import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { Headphones, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { toast } from "sonner";

export default function Checkout() {
  const { user, isAuthenticated } = useAuth();
  const { data: cartItems, isLoading: cartLoading } = trpc.cart.getItems.useQuery();
  const createOrderMutation = trpc.orders.create.useMutation();
  
  const [formData, setFormData] = useState({
    customerName: user?.name || "",
    customerEmail: user?.email || "",
    customerPhone: "",
    shippingAddress: "",
    city: "",
    postalCode: "",
  });

  const [orderCreated, setOrderCreated] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-border">
          <nav className="container max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="flex items-center gap-2">
              <Headphones className="w-8 h-8 text-accent" />
              <span className="text-2xl font-bold text-accent">ProSound X</span>
            </Link>
          </nav>
        </header>

        <div className="container max-w-2xl mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl font-bold mb-4 text-foreground">يجب تسجيل الدخول أولاً</h1>
          <p className="text-muted-foreground mb-8">يرجى تسجيل الدخول لإكمال عملية الشراء</p>
          <Link href="/">
            <Button size="lg">العودة للرئيسية</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (cartLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">جاري تحميل السلة...</p>
        </div>
      </div>
    );
  }

  const subtotal = cartItems?.reduce((sum, item) => sum + (299 * item.quantity), 0) || 0;
  const shippingCost = subtotal > 0 ? 50 : 0;
  const tax = subtotal * 0.15;
  const total = subtotal + shippingCost + tax;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.customerPhone || !formData.shippingAddress || !formData.city) {
      toast.error("يرجى ملء جميع الحقول المطلوبة");
      return;
    }

    if (!cartItems || cartItems.length === 0) {
      toast.error("السلة فارغة");
      return;
    }

    try {
      const result = await createOrderMutation.mutateAsync({
        totalAmount: total.toFixed(2),
        shippingCost: shippingCost.toFixed(2),
        tax: tax.toFixed(2),
        discount: "0",
        shippingAddress: `${formData.shippingAddress}, ${formData.city}${formData.postalCode ? " " + formData.postalCode : ""}`,
        customerName: formData.customerName || "",
        customerEmail: formData.customerEmail || "",
        customerPhone: formData.customerPhone || "",
        items: cartItems.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          price: "299",
          color: item.color || "",
        })),
      });

      if (result.success) {
        setOrderNumber(result.orderNumber);
        setOrderCreated(true);
        toast.success("تم إنشاء الطلب بنجاح!");
      }
    } catch (error) {
      toast.error("حدث خطأ في إنشاء الطلب");
      console.error(error);
    }
  };

  if (orderCreated) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-border">
          <nav className="container max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="flex items-center gap-2">
              <Headphones className="w-8 h-8 text-accent" />
              <span className="text-2xl font-bold text-accent">ProSound X</span>
            </Link>
          </nav>
        </header>

        <div className="container max-w-2xl mx-auto px-4 py-12">
          <Card className="p-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
            <h1 className="text-3xl font-bold mb-4 text-foreground">تم تأكيد الطلب بنجاح!</h1>
            <p className="text-muted-foreground mb-6">شكراً لك على شرائك من ProSound X</p>
            
            <div className="bg-secondary/30 p-6 rounded-lg mb-8">
              <p className="text-sm text-muted-foreground mb-2">رقم الطلب</p>
              <p className="text-2xl font-bold text-accent">{orderNumber}</p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between">
                <span className="text-muted-foreground">الإجمالي الفرعي:</span>
                <span className="font-semibold">{subtotal.toFixed(2)} ر.س</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">الشحن:</span>
                <span className="font-semibold">{shippingCost.toFixed(2)} ر.س</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">الضريبة:</span>
                <span className="font-semibold">{tax.toFixed(2)} ر.س</span>
              </div>
              <div className="border-t pt-4 flex justify-between">
                <span className="font-bold">الإجمالي:</span>
                <span className="text-2xl font-bold text-accent">{total.toFixed(2)} ر.س</span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-8">
              سيتم إرسال تفاصيل الطلب إلى بريدك الإلكتروني: {formData.customerEmail}
            </p>

            <div className="flex gap-4">
              <Link href="/account" className="flex-1">
                <Button variant="outline" className="w-full">
                  عرض الطلبات
                </Button>
              </Link>
              <Link href="/products" className="flex-1">
                <Button className="w-full">
                  متابعة التسوق
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-border">
        <nav className="container max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <Headphones className="w-8 h-8 text-accent" />
            <span className="text-2xl font-bold text-accent">ProSound X</span>
          </Link>
          <Link href="/cart" className="flex items-center gap-2 text-foreground hover:text-accent">
            <ArrowRight className="w-5 h-5" />
            <span>العودة للسلة</span>
          </Link>
        </nav>
      </header>

      <div className="container max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-12 text-foreground">إكمال الشراء</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="md:col-span-2">
            <Card className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-6 text-foreground">معلومات التوصيل</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-foreground">الاسم الكامل</label>
                      <Input
                        value={formData.customerName}
                        onChange={(e) => setFormData({...formData, customerName: e.target.value})}
                        placeholder="أدخل اسمك الكامل"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-foreground">البريد الإلكتروني</label>
                      <Input
                        type="email"
                        value={formData.customerEmail}
                        onChange={(e) => setFormData({...formData, customerEmail: e.target.value})}
                        placeholder="أدخل بريدك الإلكتروني"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-foreground">رقم الهاتف</label>
                      <Input
                        value={formData.customerPhone}
                        onChange={(e) => setFormData({...formData, customerPhone: e.target.value})}
                        placeholder="+966501234567"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-foreground">العنوان</label>
                      <Input
                        value={formData.shippingAddress}
                        onChange={(e) => setFormData({...formData, shippingAddress: e.target.value})}
                        placeholder="أدخل عنوان التوصيل"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2 text-foreground">المدينة</label>
                        <Input
                          value={formData.city}
                          onChange={(e) => setFormData({...formData, city: e.target.value})}
                          placeholder="المدينة"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2 text-foreground">الرمز البريدي</label>
                        <Input
                          value={formData.postalCode}
                          onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                          placeholder="الرمز البريدي"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full"
                  disabled={createOrderMutation.isPending}
                >
                  {createOrderMutation.isPending ? "جاري معالجة الطلب..." : "إكمال الشراء"}
                </Button>
              </form>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6 text-foreground">ملخص الطلب</h2>

              <div className="space-y-4 mb-6">
                {cartItems?.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <div>
                      <p className="font-medium text-foreground">سماعات ProSound X</p>
                      <p className="text-xs text-muted-foreground">الكمية: {item.quantity}</p>
                    </div>
                    <p className="font-medium text-foreground">{(299 * item.quantity).toFixed(2)} ر.س</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t pt-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">الإجمالي الفرعي:</span>
                  <span className="font-medium">{subtotal.toFixed(2)} ر.س</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">الشحن:</span>
                  <span className="font-medium">{shippingCost.toFixed(2)} ر.س</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">الضريبة (15%):</span>
                  <span className="font-medium">{tax.toFixed(2)} ر.س</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-3">
                  <span>الإجمالي:</span>
                  <span className="text-accent">{total.toFixed(2)} ر.س</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
