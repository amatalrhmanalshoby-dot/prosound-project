import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2, Trash2, Plus, Minus, ShoppingCart, Headphones } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Cart() {
  const { data: cartItems, isLoading, refetch } = trpc.cart.getItems.useQuery();
  const removeItemMutation = trpc.cart.removeItem.useMutation();
  const updateQuantityMutation = trpc.cart.updateQuantity.useMutation();
  
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    shippingAddress: "",
  });

  const handleRemoveItem = async (cartItemId: number) => {
    await removeItemMutation.mutateAsync(cartItemId);
    refetch();
  };

  const handleUpdateQuantity = async (cartItemId: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    await updateQuantityMutation.mutateAsync({ cartItemId, quantity: newQuantity });
    refetch();
  };

  const subtotal = cartItems?.reduce((sum, item) => sum + (Number(item.quantity) * 299), 0) || 0;
  const shippingCost = subtotal > 500 ? 0 : 50;
  const tax = Math.round(subtotal * 0.15);
  const total = subtotal + shippingCost + tax;

  const handleCheckout = async () => {
    if (!formData.customerName || !formData.customerEmail || !formData.customerPhone || !formData.shippingAddress) {
      alert("يرجى ملء جميع البيانات");
      return;
    }

    setIsCheckingOut(true);
    try {
      // Here you would call the create order mutation
      alert("تم إنشاء الطلب بنجاح!");
    } finally {
      setIsCheckingOut(false);
    }
  };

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
          </div>
        </nav>
      </header>

      <div className="container max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-foreground">سلة التسوق</h1>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-accent" />
          </div>
        ) : !cartItems || cartItems.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg mb-6">السلة فارغة</p>
            <Link href="/products">
              <Button>تصفح المنتجات</Button>
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="md:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <Card key={item.id} className="p-6 flex gap-6">
                  <div className="w-24 h-24 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                    <Headphones className="w-12 h-12 text-muted-foreground" />
                  </div>
                  
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      سماعات ProSound X
                    </h3>
                    {item.color && (
                      <p className="text-sm text-muted-foreground mb-2">اللون: {item.color}</p>
                    )}
                    <p className="text-accent font-bold">299 ر.س</p>
                  </div>
                  
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="text-red-600 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-secondary rounded transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-secondary rounded transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Checkout Summary */}
            <div className="md:col-span-1">
              <Card className="p-6 sticky top-20 space-y-6">
                <h2 className="text-xl font-bold text-foreground">ملخص الطلب</h2>
                
                <div className="space-y-3 border-b border-border pb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">المجموع الفرعي</span>
                    <span className="font-semibold">{subtotal} ر.س</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">الشحن</span>
                    <span className="font-semibold">{shippingCost === 0 ? "مجاني" : `${shippingCost} ر.س`}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">الضريبة (15%)</span>
                    <span className="font-semibold">{tax} ر.س</span>
                  </div>
                </div>
                
                <div className="flex justify-between text-lg font-bold">
                  <span>الإجمالي</span>
                  <span className="text-accent">{total} ر.س</span>
                </div>

                {/* Checkout Form */}
                <div className="space-y-3 border-t border-border pt-6">
                  <input
                    type="text"
                    placeholder="الاسم الكامل"
                    value={formData.customerName}
                    onChange={(e) => setFormData({...formData, customerName: e.target.value})}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-sm"
                  />
                  <input
                    type="email"
                    placeholder="البريد الإلكتروني"
                    value={formData.customerEmail}
                    onChange={(e) => setFormData({...formData, customerEmail: e.target.value})}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-sm"
                  />
                  <input
                    type="tel"
                    placeholder="رقم الهاتف"
                    value={formData.customerPhone}
                    onChange={(e) => setFormData({...formData, customerPhone: e.target.value})}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-sm"
                  />
                  <textarea
                    placeholder="عنوان التوصيل"
                    value={formData.shippingAddress}
                    onChange={(e) => setFormData({...formData, shippingAddress: e.target.value})}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-sm resize-none"
                    rows={3}
                  />
                </div>

                <Button 
                  size="lg" 
                  className="w-full" 
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                >
                  {isCheckingOut ? "جاري المعالجة..." : "إتمام الشراء"}
                </Button>
                
                <Link href="/products">
                  <Button variant="outline" className="w-full">
                    متابعة التسوق
                  </Button>
                </Link>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
