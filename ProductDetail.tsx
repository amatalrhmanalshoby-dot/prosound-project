import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2, ShoppingCart, Star, Headphones, Check, X } from "lucide-react";
import { Link, useParams } from "wouter";
import { useState } from "react";

export default function ProductDetail() {
  const { id } = useParams();
  const productId = parseInt(id || "0");
  
  const { data: product, isLoading } = trpc.products.getById.useQuery(productId);
  const { data: reviews } = trpc.reviews.getByProduct.useQuery(productId);
  
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("black");

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Headphones className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground text-lg">المنتج غير موجود</p>
          <Link href="/products">
            <Button className="mt-4">العودة للمنتجات</Button>
          </Link>
        </div>
      </div>
    );
  }

  const specifications = product.specifications ? JSON.parse(product.specifications) : {};
  const colors = ["black", "silver", "gold", "blue", "red"];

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
            <Link href="/cart" className="text-foreground hover:text-accent">
              السلة
            </Link>
            <Link href="/products" className="text-foreground hover:text-accent">
              المنتجات
            </Link>
          </div>
        </nav>
      </header>

      <div className="container max-w-7xl mx-auto px-4 py-12">
        <Link href="/products" className="text-accent hover:underline mb-6 inline-block">
          ← العودة للمنتجات
        </Link>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="flex items-center justify-center bg-secondary rounded-lg h-96">
            {product.image ? (
              <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-lg" />
            ) : (
              <Headphones className="w-32 h-32 text-muted-foreground" />
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">{product.name}</h1>
              <p className="text-muted-foreground text-lg">{product.description}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(Number(product.rating) || 0) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">({product.reviewCount} تقييم)</span>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-accent">{Number(product.price).toFixed(2)}</span>
                <span className="text-sm text-muted-foreground">ر.س</span>
                {product.originalPrice && (
                  <span className="text-lg text-muted-foreground line-through">{Number(product.originalPrice).toFixed(2)} ر.س</span>
                )}
              </div>
              {product.stock > 0 ? (
                <p className="text-sm text-green-600 font-semibold">متوفر في المخزون</p>
              ) : (
                <p className="text-sm text-red-600 font-semibold">غير متوفر حالياً</p>
              )}
            </div>

            {/* Color Selection */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">اختر اللون</label>
              <div className="flex gap-3">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${
                      selectedColor === color ? "border-accent scale-110" : "border-border"
                    }`}
                    style={{
                      backgroundColor: color === "black" ? "#000" : color === "silver" ? "#c0c0c0" : color === "gold" ? "#ffd700" : color === "blue" ? "#0066cc" : "#ff0000"
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">الكمية</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 border border-border rounded-lg hover:bg-secondary transition-colors"
                >
                  −
                </button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 border border-border rounded-lg hover:bg-secondary transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button size="lg" className="w-full" disabled={product.stock === 0}>
              <ShoppingCart className="w-5 h-5 ml-2" />
              أضف إلى السلة
            </Button>

            {/* Specifications */}
            {Object.keys(specifications).length > 0 && (
              <div className="border-t border-border pt-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">المواصفات التقنية</h3>
                <div className="space-y-3">
                  {Object.entries(specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{key}</span>
                      <span className="font-semibold text-foreground">{String(value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Features */}
            <div className="border-t border-border pt-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">المميزات الرئيسية</h3>
              <ul className="space-y-2">
                {[
                  "تقنية Hi-Fi للصوت الاحترافي",
                  "عزل تام للضوضاء",
                  "بطارية 40 ساعة",
                  "مقاومة للماء IPX4",
                  "توافق كامل مع جميع الأجهزة"
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16 border-t border-border pt-12">
          <h2 className="text-2xl font-bold text-foreground mb-8">التقييمات والمراجعات</h2>
          
          {reviews && reviews.length > 0 ? (
            <div className="grid gap-6">
              {reviews.map((review) => (
                <Card key={review.id} className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                          />
                        ))}
                      </div>
                      <h4 className="font-semibold text-foreground">{review.title}</h4>
                    </div>
                    {review.verified && (
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                        تم التحقق من الشراء
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground text-sm">{review.comment}</p>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">لا توجد مراجعات حتى الآن</p>
          )}
        </div>
      </div>
    </div>
  );
}
