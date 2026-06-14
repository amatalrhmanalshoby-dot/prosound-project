import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Loader2, Headphones, Package, ShoppingCart, Plus, Edit2, Trash2 } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Admin() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("products");
  const [showAddForm, setShowAddForm] = useState(false);
  
  const { data: products, isLoading: productsLoading } = trpc.admin.getAllProducts.useQuery();
  const { data: orders, isLoading: ordersLoading } = trpc.admin.getAllOrders.useQuery();

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground text-lg mb-4">ليس لديك صلاحية الوصول</p>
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
            <span className="text-sm text-muted-foreground">مرحباً، {user.name}</span>
            <Link href="/">
              <Button variant="outline" size="sm">
                العودة للموقع
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      <div className="container max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-foreground">لوحة تحكم المدير</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-border">
          <button
            onClick={() => setActiveTab("products")}
            className={`px-4 py-2 font-semibold transition-colors ${
              activeTab === "products"
                ? "text-accent border-b-2 border-accent"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Package className="w-4 h-4 inline mr-2" />
            المنتجات
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-2 font-semibold transition-colors ${
              activeTab === "orders"
                ? "text-accent border-b-2 border-accent"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <ShoppingCart className="w-4 h-4 inline mr-2" />
            الطلبات
          </button>
        </div>

        {/* Products Tab */}
        {activeTab === "products" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-foreground">إدارة المنتجات</h2>
              <Button onClick={() => setShowAddForm(!showAddForm)}>
                <Plus className="w-4 h-4 ml-2" />
                إضافة منتج
              </Button>
            </div>

            {showAddForm && (
              <Card className="p-6 mb-6">
                <h3 className="text-lg font-bold mb-4 text-foreground">إضافة منتج جديد</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <input type="text" placeholder="اسم المنتج" className="px-3 py-2 border border-border rounded-lg" />
                  <input type="number" placeholder="السعر" className="px-3 py-2 border border-border rounded-lg" />
                  <input type="number" placeholder="الكمية المتاحة" className="px-3 py-2 border border-border rounded-lg" />
                  <input type="text" placeholder="الفئة" className="px-3 py-2 border border-border rounded-lg" />
                  <textarea placeholder="الوصف" className="md:col-span-2 px-3 py-2 border border-border rounded-lg" />
                  <div className="md:col-span-2 flex gap-2">
                    <Button className="flex-1">حفظ</Button>
                    <Button variant="outline" className="flex-1" onClick={() => setShowAddForm(false)}>
                      إلغاء
                    </Button>
                  </div>
                </div>
              </Card>
            )}

            {productsLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-accent" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-foreground">المنتج</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">السعر</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">المخزون</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">الحالة</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products?.map((product) => (
                      <tr key={product.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                        <td className="py-3 px-4 font-semibold text-foreground">{product.name}</td>
                        <td className="py-3 px-4 text-accent">{product.price} ر.س</td>
                        <td className="py-3 px-4 text-foreground">{product.stock}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            product.active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                          }`}>
                            {product.active ? "نشط" : "معطل"}
                          </span>
                        </td>
                        <td className="py-3 px-4 flex gap-2">
                          <button className="p-2 hover:bg-secondary rounded transition-colors">
                            <Edit2 className="w-4 h-4 text-blue-600" />
                          </button>
                          <button className="p-2 hover:bg-secondary rounded transition-colors">
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">إدارة الطلبات</h2>

            {ordersLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-accent" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-foreground">رقم الطلب</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">العميل</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">المبلغ</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">الحالة</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">التاريخ</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders?.map((order) => (
                      <tr key={order.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                        <td className="py-3 px-4 font-semibold text-foreground">{order.orderNumber}</td>
                        <td className="py-3 px-4 text-foreground">{order.customerName}</td>
                        <td className="py-3 px-4 text-accent font-bold">{order.totalAmount} ر.س</td>
                        <td className="py-3 px-4">
                          <select className="px-2 py-1 border border-border rounded text-sm">
                            <option value="pending">قيد الانتظار</option>
                            <option value="processing">قيد المعالجة</option>
                            <option value="shipped">مشحون</option>
                            <option value="delivered">تم التوصيل</option>
                            <option value="cancelled">ملغى</option>
                          </select>
                        </td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">
                          {new Date(order.createdAt).toLocaleDateString("ar-SA")}
                        </td>
                        <td className="py-3 px-4">
                          <Button variant="outline" size="sm">
                            عرض التفاصيل
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
