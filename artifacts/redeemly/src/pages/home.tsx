import { Link } from "wouter";
import { useGetFeaturedProducts, useGetStats, useListCategories } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Gamepad2, MessageCircle, ShoppingBag, Monitor, Play, Smartphone,
  CreditCard, Package, Zap, Shield, Clock, Headphones,
  CheckCircle2, ArrowLeft, Star
} from "lucide-react";

const categoryIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  games: Gamepad2,
  chat: MessageCircle,
  "digital-stores": ShoppingBag,
  "gaming-platforms": Monitor,
  streaming: Play,
  telecom: Smartphone,
  payments: CreditCard,
  software: Package,
};

const TESTIMONIALS = [
  { name: "أحمد محمد", country: "مصر", text: "أفضل منصة لشراء بطاقات الألعاب! تسليم فوري ودعم ممتاز. استخدمها منذ سنتين ولم أندم أبداً.", rating: 5 },
  { name: "فاطمة العلي", country: "السعودية", text: "سهولة الشراء والتنوع الكبير في المنتجات جعلني أعتمد على ريديملي دائماً. شكراً جزيلاً!", rating: 5 },
  { name: "يوسف الحسن", country: "العراق", text: "سعر ممتاز ووصل الكود في ثوانٍ. هذه المنصة تستحق الثقة والتوصية لكل الأصدقاء.", rating: 5 },
  { name: "نور عبدالله", country: "الكويت", text: "اشتريت اشتراك نتفليكس تركي وكان رائعاً بأسعار لا تصدق. أنصح الجميع بهذا الموقع.", rating: 5 },
];

const HOW_IT_WORKS = [
  { step: "01", title: "اختر المنتج", desc: "تصفح أكثر من 283 منتجاً رقمياً من ألعاب وبطاقات وشحن اتصالات." },
  { step: "02", title: "أتمم الدفع", desc: "اختر طريقة الدفع المفضلة لديك من بين طرق متعددة ومأمونة." },
  { step: "03", title: "استلم الكود فوراً", desc: "يصلك الكود أو البطاقة الرقمية خلال ثوانٍ مباشرة بعد الدفع." },
  { step: "04", title: "استمتع!", desc: "فعّل الكود على المنصة المطلوبة واستمتع بتجربتك الرقمية." },
];

export default function Home() {
  const { data: featured, isLoading: loadingFeatured } = useGetFeaturedProducts();
  const { data: stats, isLoading: loadingStats } = useGetStats();
  const { data: categories, isLoading: loadingCategories } = useListCategories();

  return (
    <div className="flex flex-col w-full">

      {/* ── HERO ── */}
      <section className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden py-16 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/8 via-background/0 to-background -z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,98,0,0.18)_0%,transparent_60%)] -z-10" />
        {/* Decorative orb */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -z-10" />

        <div className="container px-4 text-center z-10 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              <Zap className="h-4 w-4" />
              أكثر من مليون عملية ناجحة
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black mb-6 tracking-tight leading-tight">
              اشحن منصات الألعاب <span className="text-primary">⚡</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-[560px] mx-auto mb-10 leading-relaxed">
              أكثر من 283 منتج رقمي • تسليم فوري • حسومات خاصة للتجار
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/shop">
                <Button size="lg" className="text-base md:text-lg px-8 h-14 font-bold bg-primary hover:bg-primary/90 text-white shadow-[0_0_30px_rgba(255,98,0,0.4)] hover:shadow-[0_0_50px_rgba(255,98,0,0.6)] transition-all">
                  ابدأ الآن ⚡
                </Button>
              </Link>
              <Link href="/register">
                <Button size="lg" variant="outline" className="text-base md:text-lg px-8 h-14 font-bold border-border/60 hover:border-primary/50 hover:text-primary transition-all">
                  إنشاء حساب مجاني
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-10 border-y border-border/40 bg-card/20">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {loadingStats
              ? Array(4).fill(0).map((_, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <Skeleton className="h-10 w-24 bg-primary/10" />
                  <Skeleton className="h-4 w-20" />
                </div>
              ))
              : stats && (
                <>
                  <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex flex-col gap-1">
                    <span className="text-3xl md:text-4xl font-black text-primary">+{Math.floor(stats.totalUsers / 1000)}K</span>
                    <span className="text-sm text-muted-foreground">مستخدم نشط</span>
                  </motion.div>
                  <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="flex flex-col gap-1">
                    <span className="text-3xl md:text-4xl font-black text-primary">+{Math.floor(stats.totalOrders / 1000)}K</span>
                    <span className="text-sm text-muted-foreground">عملية ناجحة</span>
                  </motion.div>
                  <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="flex flex-col gap-1">
                    <span className="text-3xl md:text-4xl font-black text-primary">{stats.totalProducts}+</span>
                    <span className="text-sm text-muted-foreground">منتج رقمي</span>
                  </motion.div>
                  <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="flex flex-col gap-1">
                    <span className="text-3xl md:text-4xl font-black text-primary">{stats.countriesServed}</span>
                    <span className="text-sm text-muted-foreground">دولة مدعومة</span>
                  </motion.div>
                </>
              )}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="py-16">
        <div className="container px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">الأقسام</h2>
            <Link href="/shop" className="flex items-center gap-1 text-primary text-sm hover:underline">
              عرض الكل <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
          {/* Horizontal scroll on mobile, grid on desktop */}
          <div className="flex gap-4 overflow-x-auto pb-4 md:pb-0 md:grid md:grid-cols-4 lg:grid-cols-8 scrollbar-hide">
            {loadingCategories
              ? Array(8).fill(0).map((_, i) => <Skeleton key={i} className="h-28 w-28 md:w-auto shrink-0 rounded-xl" />)
              : categories?.map((cat, i) => {
                const Icon = categoryIconMap[cat.id] ?? Gamepad2;
                return (
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="shrink-0 w-28 md:w-auto"
                  >
                    <Link href={`/shop?category=${cat.id}`}>
                      <Card className="hover:border-primary/60 transition-all cursor-pointer bg-card/40 backdrop-blur hover:shadow-[0_0_20px_rgba(255,98,0,0.2)] group h-full">
                        <CardContent className="p-4 flex flex-col items-center justify-center text-center gap-3">
                          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <Icon className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                          </div>
                          <span className="font-semibold text-xs md:text-sm leading-tight">{cat.nameAr}</span>
                          <span className="text-xs text-muted-foreground">{cat.productCount} منتج</span>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                );
              })}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="py-16 bg-card/10">
        <div className="container px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">منتجات مميزة</h2>
            <Link href="/shop" className="flex items-center gap-1 text-primary text-sm hover:underline">
              عرض الكل <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
            {loadingFeatured
              ? Array(8).fill(0).map((_, i) => <Skeleton key={i} className="aspect-[3/4] w-full rounded-xl" />)
              : featured?.slice(0, 8).map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link href={`/product/${product.id}`}>
                    <Card className="h-full hover:border-primary/60 transition-all cursor-pointer bg-card/50 overflow-hidden group hover:shadow-[0_0_25px_rgba(255,98,0,0.2)]">
                      <div className="aspect-square relative bg-muted overflow-hidden">
                        <img
                          src={product.imageUrl}
                          alt={product.nameAr}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {product.instantDelivery && (
                          <div className="absolute top-2 right-2 bg-primary text-white text-[10px] font-black px-2 py-0.5 rounded shadow-lg">
                            توصيل فوري
                          </div>
                        )}
                        {product.badge && (
                          <div className="absolute top-2 left-2 bg-card/90 text-primary text-[10px] font-bold px-2 py-0.5 rounded border border-primary/30">
                            {product.badge}
                          </div>
                        )}
                      </div>
                      <CardContent className="p-3 md:p-4">
                        <h3 className="font-bold text-sm md:text-base mb-2 truncate">{product.nameAr}</h3>
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-base md:text-lg font-black text-primary">{product.price} {product.currency}</span>
                          <Button
                            size="sm"
                            className="text-xs md:text-sm bg-primary/10 hover:bg-primary text-primary hover:text-white border border-primary/30 transition-all"
                          >
                            اشترِ الآن
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,98,0,0.06)_0%,transparent_70%)] -z-10" />
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">كيف يعمل ريديملي؟</h2>
            <p className="text-muted-foreground">أربع خطوات بسيطة وتستمتع برقميك</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="relative bg-card/40 border-border/40 hover:border-primary/40 transition-all text-center group h-full">
                  <CardContent className="p-6 flex flex-col items-center gap-4">
                    <div className="text-5xl font-black text-primary/20 group-hover:text-primary/40 transition-colors leading-none">
                      {item.step}
                    </div>
                    <CheckCircle2 className="h-8 w-8 text-primary" />
                    <h3 className="font-bold text-base md:text-lg">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </CardContent>
                  {i < HOW_IT_WORKS.length - 1 && (
                    <div className="hidden md:block absolute -left-3 top-1/2 -translate-y-1/2 text-primary/30 text-2xl z-10">←</div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-16 bg-card/10">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">ماذا يقول عملاؤنا؟</h2>
            <p className="text-muted-foreground">آراء حقيقية من عملائنا حول العالم العربي</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="bg-card/50 border-border/40 hover:border-primary/30 transition-all h-full">
                  <CardContent className="p-5 flex flex-col gap-4 h-full">
                    <div className="flex gap-1">
                      {Array(t.rating).fill(0).map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">"{t.text}"</p>
                    <div>
                      <p className="font-bold text-sm">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.country}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-20">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">لماذا تختار ريديملي؟</h2>
            <p className="text-muted-foreground">نقدم لك الأفضل دائماً في كل خطوة</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Zap, title: "تسليم فوري", desc: "استلم الأكواد والبطاقات فور إتمام عملية الدفع مباشرة بدون أي انتظار." },
              { icon: Shield, title: "دفع آمن 100%", desc: "نوفر طرق دفع متعددة وآمنة تناسب جميع الدول العربية بتشفير SSL." },
              { icon: Clock, title: "متاح 24/7", desc: "المنصة متاحة على مدار الساعة طوال أيام الأسبوع دون انقطاع." },
              { icon: Headphones, title: "دعم فني متميز", desc: "فريق دعم متخصص متواجد دائماً لحل أي مشكلة تواجهك في أسرع وقت." },
            ].map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="bg-card/30 border-border/40 hover:border-primary/40 transition-all h-full">
                  <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                    <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold">{title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
