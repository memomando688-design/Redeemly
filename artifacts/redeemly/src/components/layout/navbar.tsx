import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useGetCart, useListCategories } from "@workspace/api-client-react";
import { Search, ShoppingCart, User, Menu, X, Home, Grid, LogOut, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";

export function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const { data: cart } = useGetCart();
  const { data: categories } = useListCategories();
  const [search, setSearch] = useState("");
  const [location, setLocation] = useLocation();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) setLocation(`/shop?search=${encodeURIComponent(search)}`);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/90 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between px-4 gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1 shrink-0">
          <span className="text-primary font-black text-xl tracking-tight">⚡ ريديملي</span>
        </Link>

        {/* Search Bar - Desktop */}
        <form onSubmit={handleSearch} className="hidden md:flex relative flex-1 max-w-md">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث عن المنتجات..."
            className="flex h-10 w-full rounded-lg border border-border/60 bg-card/60 px-3 py-2 pr-10 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50"
          />
        </form>

        {/* Right Actions */}
        <div className="flex items-center gap-1 md:gap-2">
          <Link href="/shop" className="hidden md:block text-sm font-medium text-muted-foreground hover:text-primary transition-colors px-2">
            المتجر
          </Link>

          {/* Cart */}
          <Link href="/cart">
            <Button variant="ghost" size="icon" className="relative hover:text-primary" data-testid="button-cart">
              <ShoppingCart className="h-5 w-5" />
              {cart && cart.itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-black text-primary-foreground">
                  {cart.itemCount}
                </span>
              )}
            </Button>
          </Link>

          {/* Auth - Desktop */}
          {isAuthenticated ? (
            <Link href="/dashboard" className="hidden md:block">
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          ) : (
            <Link href="/login" className="hidden md:block">
              <Button className="bg-primary hover:bg-primary/90 text-white text-sm font-bold px-4 h-9">
                تسجيل الدخول
              </Button>
            </Link>
          )}

          {/* Mobile Hamburger */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden hover:text-primary" data-testid="button-hamburger">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm bg-background border-border p-0 flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border/50">
                <span className="text-primary font-black text-xl">⚡ ريديملي</span>
                <SheetClose asChild>
                  <Button variant="ghost" size="icon"><X className="h-5 w-5" /></Button>
                </SheetClose>
              </div>

              {/* Mobile Search */}
              <div className="p-4 border-b border-border/30">
                <form onSubmit={handleSearch} className="relative">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="ابحث عن المنتجات..."
                    className="flex h-10 w-full rounded-lg border border-border/60 bg-card/60 px-3 py-2 pr-10 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </form>
              </div>

              {/* Nav Links */}
              <div className="flex flex-col p-2 border-b border-border/30 space-y-1">
                <SheetClose asChild>
                  <Link href="/">
                    <div className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-card/60 transition-colors cursor-pointer">
                      <Home className="h-5 w-5 text-primary" />
                      <span className="font-medium">الرئيسية</span>
                    </div>
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link href="/shop">
                    <div className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-card/60 transition-colors cursor-pointer">
                      <Grid className="h-5 w-5 text-primary" />
                      <span className="font-medium">جميع المنتجات</span>
                    </div>
                  </Link>
                </SheetClose>
                {isAuthenticated && (
                  <SheetClose asChild>
                    <Link href="/dashboard">
                      <div className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-card/60 transition-colors cursor-pointer">
                        <LayoutDashboard className="h-5 w-5 text-primary" />
                        <span className="font-medium">لوحة التحكم</span>
                      </div>
                    </Link>
                  </SheetClose>
                )}
              </div>

              {/* Categories */}
              <div className="flex-1 overflow-y-auto p-4">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">الأقسام</p>
                <div className="space-y-1">
                  {categories?.map((cat) => (
                    <SheetClose key={cat.id} asChild>
                      <Link href={`/shop?category=${cat.id}`}>
                        <div className="flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer group">
                          <span className="font-medium text-sm">{cat.nameAr}</span>
                          <span className="text-xs text-muted-foreground group-hover:text-primary/70 bg-card px-2 py-0.5 rounded-full">
                            {cat.productCount}
                          </span>
                        </div>
                      </Link>
                    </SheetClose>
                  ))}
                </div>
              </div>

              {/* Footer Auth */}
              <div className="p-4 border-t border-border/50">
                {isAuthenticated ? (
                  <Button
                    variant="outline"
                    className="w-full border-destructive/50 text-destructive hover:bg-destructive/10"
                    onClick={() => { logout(); }}
                  >
                    <LogOut className="h-4 w-4 ml-2" />
                    تسجيل الخروج
                  </Button>
                ) : (
                  <div className="space-y-2">
                    <SheetClose asChild>
                      <Link href="/login">
                        <Button className="w-full bg-primary hover:bg-primary/90 font-bold">تسجيل الدخول</Button>
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link href="/register">
                        <Button variant="outline" className="w-full border-border">إنشاء حساب</Button>
                      </Link>
                    </SheetClose>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
