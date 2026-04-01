import { useState } from "react";
import { useGetDashboardSummary, useListOrders } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/hooks/use-auth";
import { useLocation, Link } from "wouter";
import { useEffect } from "react";
import {
  ShoppingBag, Wallet, Key, Headphones, Settings, LogOut, Menu,
  TrendingUp, Clock, CheckCircle, XCircle, LayoutDashboard, ChevronLeft
} from "lucide-react";

type Tab = "overview" | "orders" | "codes" | "wallet" | "support" | "settings";

const NAV_ITEMS: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "نظرة عامة", icon: LayoutDashboard },
  { id: "orders", label: "طلباتي", icon: ShoppingBag },
  { id: "codes", label: "أكوادي", icon: Key },
  { id: "wallet", label: "المحفظة", icon: Wallet },
  { id: "support", label: "الدعم الفني", icon: Headphones },
  { id: "settings", label: "الإعدادات", icon: Settings },
];

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; class: string }> = {
    completed: { label: "مكتمل", class: "bg-green-500/15 text-green-400 border-green-500/30" },
    pending: { label: "معلق", class: "bg-orange-500/15 text-orange-400 border-orange-500/30" },
    failed: { label: "فشل", class: "bg-red-500/15 text-red-400 border-red-500/30" },
    refunded: { label: "مسترد", class: "bg-blue-500/15 text-blue-400 border-blue-500/30" },
  };
  const s = map[status] ?? { label: status, class: "bg-card text-muted-foreground border-border" };
  return (
    <span className={`px-2 py-0.5 rounded-md text-xs font-bold border ${s.class}`}>{s.label}</span>
  );
}

export default function Dashboard() {
  const { isAuthenticated, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [tab, setTab] = useState<Tab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { data: summary, isLoading } = useGetDashboardSummary({
    query: { enabled: isAuthenticated }
  });
  const { data: orders } = useListOrders({ query: { enabled: isAuthenticated && tab === "orders" } });

  useEffect(() => {
    if (!isAuthenticated) setLocation("/login");
  }, [isAuthenticated, setLocation]);

  const SidebarContent = ({ mobile = false }: { mobile?: boolean }) => (
    <div className="flex flex-col h-full">
      <div className="p-4 md:p-6">
        <div className="flex items-center gap-3 mb-6 md:mb-8">
          <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
            <span className="text-primary font-black text-sm">م</span>
          </div>
          <div>
            <p className="font-bold text-sm">{summary?.user.name ?? "المستخدم"}</p>
            <p className="text-xs text-muted-foreground">{summary?.user.phone ?? summary?.user.email ?? ""}</p>
          </div>
        </div>

        <nav className="space-y-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => { setTab(id); if (mobile) setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-all ${
                tab === id
                  ? "bg-primary/15 text-primary font-bold border border-primary/30"
                  : "hover:bg-card/60 text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
              {tab === id && <ChevronLeft className="h-3 w-3 mr-auto" />}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-4 md:p-6 border-t border-border/40">
        <Button
          variant="outline"
          size="sm"
          className="w-full border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
          onClick={logout}
        >
          <LogOut className="h-4 w-4 ml-2" />
          تسجيل الخروج
        </Button>
      </div>
    </div>
  );

  if (!isAuthenticated) return null;

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 shrink-0 border-l border-border/40 bg-card/20">
        <SidebarContent />
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0">
        {/* Mobile top bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border/40 md:hidden bg-card/20">
          <span className="font-bold text-sm">{NAV_ITEMS.find((n) => n.id === tab)?.label}</span>
          <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[80vw] max-w-xs bg-background border-border p-0">
              <SidebarContent mobile />
            </SheetContent>
          </Sheet>
        </div>

        {/* Content */}
        <div className="p-4 md:p-8">
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-8 w-48" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
              </div>
              <Skeleton className="h-64 rounded-xl" />
            </div>
          ) : (
            <>
              {/* OVERVIEW */}
              {tab === "overview" && (
                <div className="space-y-6">
                  <h1 className="text-2xl md:text-3xl font-bold">نظرة عامة</h1>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Card className="bg-card/50 border-primary/20">
                      <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground flex items-center gap-2"><Wallet className="h-4 w-4" />رصيد المحفظة</CardTitle></CardHeader>
                      <CardContent><p className="text-3xl font-black text-primary">{summary?.walletBalance ?? 0} <span className="text-base">USD</span></p></CardContent>
                    </Card>
                    <Card className="bg-card/50 border-border/40">
                      <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground flex items-center gap-2"><TrendingUp className="h-4 w-4" />إجمالي الطلبات</CardTitle></CardHeader>
                      <CardContent><p className="text-3xl font-black">{summary?.totalOrders ?? 0}</p></CardContent>
                    </Card>
                    <Card className="bg-card/50 border-green-500/20">
                      <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" />مكتملة</CardTitle></CardHeader>
                      <CardContent><p className="text-3xl font-black text-green-400">{summary?.completedOrders ?? 0}</p></CardContent>
                    </Card>
                  </div>

                  {/* Recent orders */}
                  <div>
                    <h2 className="text-lg font-bold mb-4">أحدث الطلبات</h2>
                    {summary?.recentOrders.length === 0 ? (
                      <div className="py-12 text-center text-muted-foreground border border-border/40 rounded-xl">
                        <ShoppingBag className="h-10 w-10 mx-auto mb-3 opacity-30" />
                        <p>لا توجد طلبات بعد</p>
                        <Link href="/shop"><Button size="sm" className="mt-4 bg-primary hover:bg-primary/90">تصفح المنتجات</Button></Link>
                      </div>
                    ) : (
                      <div className="overflow-x-auto rounded-xl border border-border/40">
                        <table className="w-full text-right text-sm">
                          <thead className="bg-card/50 border-b border-border/40">
                            <tr>
                              <th className="p-3 font-semibold text-muted-foreground">رقم الطلب</th>
                              <th className="p-3 font-semibold text-muted-foreground hidden sm:table-cell">التاريخ</th>
                              <th className="p-3 font-semibold text-muted-foreground">القيمة</th>
                              <th className="p-3 font-semibold text-muted-foreground">الحالة</th>
                            </tr>
                          </thead>
                          <tbody>
                            {summary?.recentOrders.map((order) => (
                              <tr key={order.id} className="border-b border-border/30 hover:bg-card/30 transition-colors">
                                <td className="p-3 font-mono text-xs text-muted-foreground">{order.id.slice(0, 8)}…</td>
                                <td className="p-3 text-muted-foreground hidden sm:table-cell">{new Date(order.createdAt).toLocaleDateString("ar-EG")}</td>
                                <td className="p-3 text-primary font-bold">{Number(order.total).toFixed(2)} $</td>
                                <td className="p-3"><StatusBadge status={order.status} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ORDERS */}
              {tab === "orders" && (
                <div className="space-y-6">
                  <h1 className="text-2xl font-bold">طلباتي</h1>
                  {!orders || orders.length === 0 ? (
                    <div className="py-16 text-center text-muted-foreground border border-border/40 rounded-xl">
                      <ShoppingBag className="h-10 w-10 mx-auto mb-3 opacity-30" />
                      <p>لا توجد طلبات بعد</p>
                      <Link href="/shop"><Button size="sm" className="mt-4 bg-primary hover:bg-primary/90">تصفح المنتجات</Button></Link>
                    </div>
                  ) : (
                    <div className="overflow-x-auto rounded-xl border border-border/40">
                      <table className="w-full text-right text-sm">
                        <thead className="bg-card/50 border-b border-border/40">
                          <tr>
                            <th className="p-3 font-semibold text-muted-foreground">رقم الطلب</th>
                            <th className="p-3 font-semibold text-muted-foreground hidden sm:table-cell">طريقة الدفع</th>
                            <th className="p-3 font-semibold text-muted-foreground hidden sm:table-cell">التاريخ</th>
                            <th className="p-3 font-semibold text-muted-foreground">القيمة</th>
                            <th className="p-3 font-semibold text-muted-foreground">الحالة</th>
                          </tr>
                        </thead>
                        <tbody>
                          {orders.map((order) => (
                            <tr key={order.id} className="border-b border-border/30 hover:bg-card/30 transition-colors">
                              <td className="p-3 font-mono text-xs text-muted-foreground">{order.id.slice(0, 8)}…</td>
                              <td className="p-3 hidden sm:table-cell text-muted-foreground">{order.paymentMethod}</td>
                              <td className="p-3 hidden sm:table-cell text-muted-foreground">{new Date(order.createdAt).toLocaleDateString("ar-EG")}</td>
                              <td className="p-3 text-primary font-bold">{Number(order.total).toFixed(2)} $</td>
                              <td className="p-3"><StatusBadge status={order.status} /></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* CODES */}
              {tab === "codes" && (
                <div className="space-y-6">
                  <h1 className="text-2xl font-bold">أكوادي</h1>
                  <div className="py-16 text-center text-muted-foreground border border-border/40 rounded-xl">
                    <Key className="h-10 w-10 mx-auto mb-3 opacity-30" />
                    <p>لا توجد أكواد بعد</p>
                    <Link href="/shop"><Button size="sm" className="mt-4 bg-primary hover:bg-primary/90">اشترِ الآن</Button></Link>
                  </div>
                </div>
              )}

              {/* WALLET */}
              {tab === "wallet" && (
                <div className="space-y-6">
                  <h1 className="text-2xl font-bold">المحفظة</h1>
                  <Card className="bg-gradient-to-br from-primary/20 to-card/60 border-primary/30">
                    <CardContent className="p-8 flex flex-col items-center text-center gap-3">
                      <Wallet className="h-12 w-12 text-primary" />
                      <p className="text-muted-foreground">رصيدك الحالي</p>
                      <p className="text-5xl font-black text-primary">{summary?.walletBalance ?? 0}</p>
                      <p className="text-muted-foreground">دولار أمريكي</p>
                      <Button className="mt-4 bg-primary hover:bg-primary/90 px-8">شحن المحفظة</Button>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* SUPPORT */}
              {tab === "support" && (
                <div className="space-y-6">
                  <h1 className="text-2xl font-bold">الدعم الفني</h1>
                  <Card className="bg-card/50 border-border/40">
                    <CardContent className="p-6 flex flex-col gap-4">
                      <p className="text-muted-foreground">هل تحتاج مساعدة؟ فريقنا متاح على مدار الساعة.</p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[
                          { label: "واتساب", sub: "+966 XX XXX XXXX" },
                          { label: "البريد الإلكتروني", sub: "support@redeemly.net" },
                          { label: "تيليجرام", sub: "@redeemly_support" },
                        ].map(({ label, sub }) => (
                          <div key={label} className="bg-card/60 border border-border/40 rounded-xl p-4 text-center hover:border-primary/40 transition-colors cursor-pointer">
                            <Headphones className="h-6 w-6 text-primary mx-auto mb-2" />
                            <p className="font-bold text-sm">{label}</p>
                            <p className="text-xs text-muted-foreground mt-1">{sub}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* SETTINGS */}
              {tab === "settings" && (
                <div className="space-y-6">
                  <h1 className="text-2xl font-bold">الإعدادات</h1>
                  <Card className="bg-card/50 border-border/40">
                    <CardContent className="p-6 space-y-6">
                      <div className="flex items-center justify-between py-3 border-b border-border/30">
                        <div>
                          <p className="font-bold">الاسم</p>
                          <p className="text-sm text-muted-foreground">{summary?.user.name ?? "المستخدم"}</p>
                        </div>
                        <Button variant="outline" size="sm" className="border-border/50">تعديل</Button>
                      </div>
                      <div className="flex items-center justify-between py-3 border-b border-border/30">
                        <div>
                          <p className="font-bold">رقم الهاتف</p>
                          <p className="text-sm text-muted-foreground">{summary?.user.phone ?? "غير محدد"}</p>
                        </div>
                        <Button variant="outline" size="sm" className="border-border/50">تعديل</Button>
                      </div>
                      <div className="flex items-center justify-between py-3">
                        <div>
                          <p className="font-bold">كلمة المرور</p>
                          <p className="text-sm text-muted-foreground">••••••••</p>
                        </div>
                        <Button variant="outline" size="sm" className="border-border/50">تغيير</Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
