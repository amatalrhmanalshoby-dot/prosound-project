import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "أحمد محمد",
      role: "مهندس صوت",
      rating: 5,
      comment: "أفضل سماعات استخدمتها في حياتي! الجودة الصوتية استثنائية والراحة لا تضاهى.",
      image: "👨‍💼"
    },
    {
      id: 2,
      name: "فاطمة علي",
      role: "موسيقار",
      rating: 5,
      comment: "تقنية الضوضاء الممتازة تجعلني أستمتع بالموسيقى بشكل كامل. استثمار رائع!",
      image: "👩‍🎤"
    },
    {
      id: 3,
      name: "محمود حسن",
      role: "رجل أعمال",
      rating: 5,
      comment: "البطارية تستمر طويلاً جداً والتصميم أنيق. أنصح به بشدة للجميع.",
      image: "👨‍💼"
    },
    {
      id: 4,
      name: "سارة أحمد",
      role: "طالبة",
      rating: 5,
      comment: "جودة الاتصال رائعة والميكروفون واضح جداً. مثالي للدراسة والعمل.",
      image: "👩‍🎓"
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">ماذا يقول عملاؤنا</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            آلاف العملاء الراضين حول العالم يثقون بجودة ProSound X
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-4xl">{testimonial.image}</div>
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
  );
}
