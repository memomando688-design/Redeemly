import { Link } from "wouter";
import { Zap, Shield, Clock, Headphones } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-card/20 mt-auto">
      {/* Trust badges */}
      <div className="border-b border-border/30 py-8">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <span className="font-bold text-sm">تسليم فوري</span>
              <span className="text-xs text-muted-foreground">استلم الكود فوراً</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <span className="font-bold text-sm">دفع آمن 100%</span>
              <span className="text-xs text-muted-foreground">بروتوكول SSL مشفر</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <span className="font-bold text-sm">متاح 24/7</span>
              <span className="text-xs text-muted-foreground">طوال اليوم والأسبوع</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Headphones className="h-6 w-6 text-primary" />
              </div>
              <span className="font-bold text-sm">دعم فني متميز</span>
              <span className="text-xs text-muted-foreground">فريق متخصص لمساعدتك</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="py-10">
        <div className="container px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="space-y-4">
              <div className="text-primary font-black text-2xl">⚡ ريديملي</div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                منصتك الأولى لشراء البطاقات الرقمية وشحن المنصات في العالم العربي. أكثر من 283 منتج متاح فوراً.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">روابط سريعة</h4>
              <div className="space-y-2">
                <Link href="/" className="block text-sm hover:text-primary transition-colors">الرئيسية</Link>
                <Link href="/shop" className="block text-sm hover:text-primary transition-colors">المتجر</Link>
                <Link href="/shop?category=games" className="block text-sm hover:text-primary transition-colors">الألعاب</Link>
                <Link href="/shop?category=streaming" className="block text-sm hover:text-primary transition-colors">الموسيقى والأفلام</Link>
                <Link href="/shop?category=telecom" className="block text-sm hover:text-primary transition-colors">شحن الاتصالات</Link>
              </div>
            </div>

            {/* Categories */}
            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">الأقسام</h4>
              <div className="space-y-2">
                <Link href="/shop?category=gaming-platforms" className="block text-sm hover:text-primary transition-colors">منصات الألعاب</Link>
                <Link href="/shop?category=digital-stores" className="block text-sm hover:text-primary transition-colors">المتاجر الرقمية</Link>
                <Link href="/shop?category=payments" className="block text-sm hover:text-primary transition-colors">المدفوعات الإلكترونية</Link>
                <Link href="/shop?category=software" className="block text-sm hover:text-primary transition-colors">البرامج</Link>
                <Link href="/shop?category=chat" className="block text-sm hover:text-primary transition-colors">برامج الدردشة</Link>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">طرق الدفع</h4>
              <div className="grid grid-cols-3 gap-2">
                {["Visa", "MasterCard", "Fawry", "Vodafone", "Mada", "STC Pay"].map((method) => (
                  <div
                    key={method}
                    className="bg-card border border-border/50 rounded-md px-2 py-1.5 text-center text-[10px] font-bold text-muted-foreground hover:border-primary/40 transition-colors"
                  >
                    {method}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border/30 py-4">
        <div className="container px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© 2025 ريديملي. جميع الحقوق محفوظة.</span>
          <div className="flex gap-4">
            <span className="hover:text-primary cursor-pointer transition-colors">سياسة الخصوصية</span>
            <span className="hover:text-primary cursor-pointer transition-colors">شروط الاستخدام</span>
            <span className="hover:text-primary cursor-pointer transition-colors">تواصل معنا</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
