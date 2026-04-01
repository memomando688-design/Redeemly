import { Link } from "wouter";
import { useGetFeaturedProducts, useGetStats, useListCategories } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Gamepad2, Zap, Shield, Clock } from "lucide-react";

export default function Home() {
  const { data: featured, isLoading: loadingFeatured } = useGetFeaturedProducts();
  const { data: stats, isLoading: loadingStats } = useGetStats();
  const { data: categories, isLoading: loadingCategories } = useListCategories();

  return (
    <div className="flex flex-col w-full pb-20">
      {/* Hero Section */}
      <section className="relative w-full py-20 md:py-32 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-background/5 -z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,98,0,0.15)_0,transparent_50%)] -z-10" />
        
        <div className="container px-4 text-center z-10 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
              اشحن منصات الألعاب <span className="text-primary glow-text">⚡</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-[600px] mx-auto mb-10 leading-relaxed">
              أكثر من 283 منتج • حسومات خاصة للتجار • تسليم فوري
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/shop">
                <Button size="lg" className="text-lg px-8 h-14 hover-glow-orange font-bold">
                  تصفح المنتجات
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-10 border-y border-border/50 bg-card/30">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {loadingStats ? (
              Array(4).fill(0).map((_, i) => (
                <div key={i} className="flex flex-col items-center space-y-2">
                  <Skeleton className="h-10 w-20" />
                  <Skeleton className="h-4 w-24" />
                </div>
              ))
            ) : stats ? (
              <>
                <div className="flex flex-col space-y-1">
                  <span className="text-3xl md:text-4xl font-bold text-primary">{Math.floor(stats.totalUsers/1000)}K+</span>
                  <span className="text-sm text-muted-foreground">مستخدم نشط</span>
                </div>
                <div className="flex flex-col space-y-1">
                  <span className="text-3xl md:text-4xl font-bold text-primary">{Math.floor(stats.totalOrders/1000)}K+</span>
                  <span className="text-sm text-muted-foreground">عملية ناجحة</span>
                </div>
                <div className="flex flex-col space-y-1">
                  <span className="text-3xl md:text-4xl font-bold text-primary">{stats.totalProducts}+</span>
                  <span className="text-sm text-muted-foreground">منتج رقمي</span>
                </div>
                <div className="flex flex-col space-y-1">
                  <span className="text-3xl md:text-4xl font-bold text-primary">{stats.countriesServed}</span>
                  <span className="text-sm text-muted-foreground">دول مدعومة</span>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">الأقسام</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {loadingCategories ? (
              Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-32 w-full rounded-xl" />)
            ) : categories?.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/shop?category=${cat.id}`}>
                  <Card className="hover:border-primary/50 transition-colors cursor-pointer bg-card/50 backdrop-blur hover-glow-orange group">
                    <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-3">
                      <Gamepad2 className="h-8 w-8 text-primary group-hover:scale-110 transition-transform" />
                      <span className="font-semibold">{cat.nameAr}</span>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-card/20">
        <div className="container px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">منتجات مميزة</h2>
            <Link href="/shop" className="text-primary hover:underline">عرض الكل</Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {loadingFeatured ? (
              Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-80 w-full rounded-xl" />)
            ) : featured?.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/product/${product.id}`}>
                  <Card className="h-full hover:border-primary/50 transition-all cursor-pointer bg-card/50 overflow-hidden group">
                    <div className="aspect-square relative bg-muted overflow-hidden">
                      <img src={product.imageUrl} alt={product.nameAr} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      {product.instantDelivery && (
                        <div className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded">
                          توصيل فوري
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-bold text-lg mb-1 truncate">{product.nameAr}</h3>
                      <div className="flex items-center justify-between mt-4">
                        <span className="text-xl font-black text-primary">{product.price} {product.currency}</span>
                        <Button size="sm" variant="secondary" className="group-hover:bg-primary group-hover:text-primary-foreground">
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

      {/* Features */}
      <section className="py-20">
        <div className="container px-4">
          <h2 className="text-3xl font-bold text-center mb-12">لماذا ريديملي؟</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">تسليم فوري</h3>
              <p className="text-muted-foreground">استلم الأكواد والبطاقات فور إتمام عملية الدفع مباشرة بدون انتظار.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">دفع آمن 100%</h3>
              <p className="text-muted-foreground">نوفر طرق دفع متعددة وآمنة تناسب جميع الدول العربية.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">دعم فني 24/7</h3>
              <p className="text-muted-foreground">فريق دعم متخصص متواجد على مدار الساعة لحل أي مشكلة.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}