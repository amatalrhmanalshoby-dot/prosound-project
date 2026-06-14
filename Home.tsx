import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { getLoginUrl } from "@/const";
import { Loader2, ShoppingCart, Headphones, Star, Zap, Shield, Truck } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();
  const { data: products, isLoading } = trpc.products.list.useQuery();
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-border">
        <nav className="container max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Headphones className="w-8 h-8 text-accent" />
            <span className="text-2xl font-bold text-accent">ProSound X</span>
          </div>
          
          <div className="flex items-center gap-6">
            <Link href="/products" className="text-foreground hover:text-accent transition-colors">
              المنتجات
            </Link>
            <Link href="/cart" className="relative text-foreground hover:text-accent transition-colors">
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">0</span>
            </Link>
            
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Link href="/account" className="text-sm text-foreground hover:text-accent">
                  {user?.name || "حسابي"}
                </Link>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => logout()}
                >
                  تسجيل الخروج
                </Button>
              </div>
            ) : (
              <Button 
                size="sm"
                onClick={() => window.location.href = getLoginUrl()}
              >
                تسجيل الدخول
              </Button>
            )}
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-accent via-accent/95 to-accent/90 text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="container max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                سماعات ProSound X
              </h1>
              <p className="text-xl text-white/90 leading-relaxed">
                تجربة صوتية استثنائية مع تقنية Hi-Fi المتقدمة وعزل تام للضوضاء. استمتع بالموسيقى بطريقة لم تختبرها من قبل.
              </p>
              <div className="flex gap-4 pt-4">
                <Link href="/products">
                  <Button size="lg" variant="secondary" className="bg-white text-accent hover:bg-white/90">
                    تصفح المنتجات
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  تعرف أكثر
                </Button>
              </div>
            </div>
            
            <div className="relative h-96 md:h-full flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-3xl blur-2xl"></div>
              <Headphones className="w-48 h-48 text-white/30 relative z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">
            لماذا ProSound X؟
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "أداء عالي", desc: "بطارية 40 ساعة وشحن سريع لمدة 10 دقائق" },
              { icon: Shield, title: "حماية كاملة", desc: "مقاومة للماء والعرق بمعيار IPX4" },
              { icon: Truck, title: "توصيل سريع", desc: "شحن مجاني وتوصيل في 24 ساعة" },
            ].map((feature, idx) => (
              <Card key={idx} className="p-8 text-center hover:shadow-lg transition-shadow duration-300">
                <feature.icon className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">
            المنتجات المميزة
          </h2>
          
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-accent" />
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {products?.slice(0, 3).map((product) => (
                <Link key={product.id} href={`/products/${product.id}`}>
                  <Card 
                    className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer h-full"
                    onMouseEnter={() => setHoveredProduct(product.id)}
                    onMouseLeave={() => setHoveredProduct(null)}
                  >
                    <div className="relative bg-secondary h-64 flex items-center justify-center overflow-hidden">
                      {product.image ? (
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      ) : (
                        <Headphones className="w-24 h-24 text-muted-foreground" />
                      )}
                      {hoveredProduct === product.id && (
                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                          <Button size="sm">عرض التفاصيل</Button>
                        </div>
                      )}
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2 text-foreground">{product.name}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{product.description}</p>
                      
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-4 h-4 ${i < Math.floor(Number(product.rating) || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`}
                            />
                          ))}
                          <span className="text-xs text-muted-foreground ml-2">({product.reviewCount})</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-2xl font-bold text-accent">{Number(product.price).toFixed(2)} ر.س</span>
                          {product.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through ml-2">{Number(product.originalPrice).toFixed(2)} ر.س</span>
                          )}
                        </div>
                        <Button size="sm" variant="outline">
                          <ShoppingCart className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Link href="/products">
              <Button size="lg" variant="outline">
                عرض جميع المنتجات
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">ماذا يقول عملاؤنا</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "أحمد محمد", role: "مهندس صوت", rating: 5, comment: "أفضل سماعات استخدمتها! جودة صوتية استثنائية.", emoji: "👨‍💼" },
              { name: "فاطمة علي", role: "موسيقار", rating: 5, comment: "تقنية الضوضاء ممتازة جداً. استثمار رائع!", emoji: "👩‍🎤" },
              { name: "محمود حسن", role: "رجل أعمال", rating: 5, comment: "البطارية تستمر طويلاً والتصميم أنيق.", emoji: "👨‍💼" },
              { name: "سارة أحمد", role: "طالبة", rating: 5, comment: "جودة الاتصال رائعة. مثالي للدراسة.", emoji: "👩‍🎓" },
            ].map((testimonial, idx) => (
              <Card key={idx} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-4xl">{testimonial.emoji}</div>
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">{testimonial.comment}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-accent text-white">
        <div className="container max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">اشترك في النشرة البريدية</h2>
          <p className="text-white/90 mb-8">احصل على أحدث العروض والمنتجات الجديدة مباشرة في بريدك الإلكتروني</p>
          
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="أدخل بريدك الإلكتروني" 
              className="flex-1 px-4 py-3 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <Button variant="secondary">اشترك</Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Headphones className="w-5 h-5" />
                ProSound X
              </h3>
              <p className="text-white/70 text-sm">سماعات احترافية للموسيقى والعمل والرياضة</p>
            </div>
            
            {[
              { title: "المتجر", links: ["المنتجات", "العروض", "المراجعات"] },
              { title: "الدعم", links: ["التواصل", "الأسئلة الشائعة", "سياسة الإرجاع"] },
              { title: "الشركة", links: ["من نحن", "المدونة", "الوظائف"] },
            ].map((col, idx) => (
              <div key={idx}>
                <h3 className="font-bold mb-4">{col.title}</h3>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-white/70 hover:text-white transition-colors text-sm">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-white/20 pt-8 text-center text-white/70 text-sm">
            <p>© 2026 ProSound X. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
