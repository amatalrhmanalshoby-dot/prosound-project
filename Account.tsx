import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Loader2, Headphones, Package, LogOut } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Account() {
  const { user, logout } = useAuth();
  const { data: orders, isLoading } = trpc.orders.list.useQuery();
  const [selectedOrder, setSelectedOrder] = useState<number | null>(null);

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground text-lg mb-4">يرجى تسجيل الدخول</p>
          <Link href="/">
            <Button>العودة للرئيسية</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-border">
        <nav className="container max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Headphones className="w-8 h-8 text-accent" />
            <span className="text-2xl font-bold text-accent">ProSound X</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <Link href="/products" className="text-foreground hover:text-accent">
              المنتجات
            </Link>
            <Link href="/cart" className="text-foreground hover:text-accent">
              السلة
            </Link>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => logout()}
            >
              <LogOut className="w-4 h-4 ml-2" />
              تسجيل الخروج
            </Button>
          </div>
        </nav>
      </header>

      <div className="container max-w-7xl mx-auto px-4 py-12">
        {/* Profile Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="md:col-span-1 p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">معلومات الحساب</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">الاسم</p>
                <p className="font-semibold text-foreground">{user.name || "غير محدد"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">البريد الإلكتروني</p>
                <p className="font-semibold text-foreground">{user.email || "غير محدد"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">تاريخ الانضمام</p>
                <p className="font-semibold text-foreground">
                  {new Date(user.createdAt).toLocaleDateString("ar-SA")}
                </p>
              </div>
            </div>
          </Card>

          {/* Quick Stats */}
          <div className="md:col-span-2 grid md:grid-cols-2 gap-4">
            <Card className="p-6 text-center">
              <Package className="w-8 h-8 text-accent mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">{orders?.length || 0}</p>
              <p className="text-sm text-muted-foreground">إجمالي الطلبات</p>
            </Card>
            <Card className="p-6 text-center">
              <p className="text-2xl font-bold text-accent">0 ر.س</p>
              <p className="text-sm text-muted-foreground">إجمالي الإنفاق</p>
            </Card>
          </div>
        </div>

        {/* Orders Section */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">الطلبات السابقة</h2>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-accent" />
            </div>
          ) : !orders || orders.length === 0 ? (
            <Card className="p-12 text-center">
              <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">لا توجد طلبات حتى الآن</p>
              <Link href="/products">
                <Button className="mt-4">ابدأ التسوق الآن</Button>
              </Link>
            </Card>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <Card 
                  key={order.id} 
                  className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{order.orderNumber}</h3>
                      <p className="text-sm text-muted-foreground">
                        {new Date(order.createdAt).toLocaleDateString("ar-SA")}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-accent">{order.totalAmount} ر.س</p>
                      <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                        order.status === "delivered" ? "bg-green-100 text-green-800" :
                        order.status === "shipped" ? "bg-blue-100 text-blue-800" :
                        order.status === "processing" ? "bg-yellow-100 text-yellow-800" :
                        "bg-gray-100 text-gray-800"
                      }`}>
                        {order.status === "pending" && "قيد الانتظار"}
                        {order.status === "processing" && "قيد المعالجة"}
                        {order.status === "shipped" && "مشحون"}
                        {order.status === "delivered" && "تم التوصيل"}
                        {order.status === "cancelled" && "ملغى"}
                      </span>
                    </div>
                  </div>

                  {selectedOrder === order.id && (
                    <div className="border-t border-border pt-4 mt-4 space-y-3">
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">اسم المستقبل</p>
                          <p className="font-semibold">{order.customerName}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">رقم الهاتف</p>
                          <p className="font-semibold">{order.customerPhone}</p>
                        </div>
                        <div className="md:col-span-2">
                          <p className="text-muted-foreground">عنوان التوصيل</p>
                          <p className="font-semibold">{order.shippingAddress}</p>
                        </div>
                      </div>

                      <div className="border-t border-border pt-3 mt-3">
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">المجموع الفرعي</span>
                            <span>{Number(order.totalAmount) - Number(order.shippingCost) - Number(order.tax)} ر.س</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">الشحن</span>
                            <span>{order.shippingCost} ر.س</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">الضريبة</span>
                            <span>{order.tax} ر.س</span>
                          </div>
                        </div>
                      </div>

                      <Button variant="outline" className="w-full mt-4">
                        إعادة الطلب
                      </Button>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
