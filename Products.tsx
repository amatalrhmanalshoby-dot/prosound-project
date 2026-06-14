import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2, ShoppingCart, Star, Headphones } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Products() {
  const { data: products, isLoading } = trpc.products.list.useQuery();
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState("newest");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", "headphones", "earbuds"];
  
  const sortedProducts = products?.sort((a, b) => {
    if (sortBy === "price-low") return Number(a.price) - Number(b.price);
    if (sortBy === "price-high") return Number(b.price) - Number(a.price);
    if (sortBy === "rating") return Number(b.rating) - Number(a.rating);
    return 0;
  });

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
            <Link href="/" className="text-foreground hover:text-accent">
              الرئيسية
            </Link>
          </div>
        </nav>
      </header>

      <div className="container max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-foreground">كتالوج المنتجات</h1>

        {/* Filters and Sorting */}
        <div className="flex flex-col md:flex-row gap-6 mb-12">
          {/* Categories */}
          <div className="flex gap-2">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat)}
                className="capitalize"
              >
                {cat === "all" ? "الكل" : cat === "headphones" ? "سماعات رأس" : "سماعات أذن"}
              </Button>
            ))}
          </div>

          {/* Sorting */}
          <div className="ml-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="newest">الأحدث</option>
              <option value="price-low">السعر: من الأقل للأعلى</option>
              <option value="price-high">السعر: من الأعلى للأقل</option>
              <option value="rating">الأعلى تقييماً</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-accent" />
          </div>
        ) : (
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {sortedProducts?.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <Card
                  className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer h-full flex flex-col"
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                >
                  <div className="relative bg-secondary h-48 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <Headphones className="w-16 h-16 text-muted-foreground" />
                    )}
                    {hoveredProduct === product.id && (
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <Button size="sm">عرض التفاصيل</Button>
                      </div>
                    )}
                  </div>

                  <div className="p-4 flex flex-col flex-grow">
                    <h3 className="text-lg font-semibold mb-2 text-foreground line-clamp-2">{product.name}</h3>
                    <p className="text-muted-foreground text-sm mb-3 line-clamp-2 flex-grow">{product.description}</p>

                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${i < Math.floor(Number(product.rating) || 0) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                        />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1">({product.reviewCount})</span>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <div>
                        <span className="text-xl font-bold text-accent">{Number(product.price).toFixed(2)}</span>
                        <span className="text-xs text-muted-foreground ml-1">ر.س</span>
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

        {!isLoading && sortedProducts?.length === 0 && (
          <div className="text-center py-12">
            <Headphones className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">لا توجد منتجات متاحة حالياً</p>
          </div>
        )}
      </div>
    </div>
  );
}
