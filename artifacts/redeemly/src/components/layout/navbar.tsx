import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useGetCart } from "@workspace/api-client-react";
import { Search, ShoppingCart, User, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { isAuthenticated } = useAuth();
  const { data: cart } = useGetCart();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-primary font-bold text-xl flex items-center gap-1">
              ⚡ ريديملي
            </span>
          </Link>
          <div className="hidden md:flex relative w-64 lg:w-96">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              placeholder="ابحث عن المنتجات..." 
              className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 pr-10 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/shop" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors hidden sm:block">المتجر</Link>
          <Link href="/cart" className="relative group">
            <Button variant="ghost" size="icon" className="relative hover:text-primary">
              <ShoppingCart className="h-5 w-5" />
              {cart && cart.itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {cart.itemCount}
                </span>
              )}
            </Button>
          </Link>
          
          {isAuthenticated ? (
            <Link href="/dashboard">
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          ) : (
            <Link href="/login">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">تسجيل الدخول</Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
