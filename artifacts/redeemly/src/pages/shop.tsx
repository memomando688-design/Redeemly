import { useState, useEffect } from "react";
import { Link, useSearch } from "wouter";
import { useListProducts, useListCategories } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Search, SlidersHorizontal, X } from "lucide-react";

export default function Shop() {
  const searchStr = useSearch();
  const params = new URLSearchParams(searchStr);
  const initialCategory = params.get("category") || undefined;
  const initialSearch = params.get("search") || "";

  const [search, setSearch] = useState(initialSearch);
  const [categoryId, setCategoryId] = useState<string | undefined>(initialCategory);
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(searchStr);
    setCategoryId(p.get("category") || undefined);
    setSearch(p.get("search") || "");
  }, [searchStr]);

  const { data: productsData, isLoading: loadingProducts } = useListProducts({ search, categoryId });
  const { data: categories, isLoading: loadingCategories } = useListCategories();

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-base font-bold mb-3">بحث</h3>
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="ابحث..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pr-10 bg-card/50 border-border/60"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div>
        <h3 className="text-base font-bold mb-3">الأقسام</h3>
        <div className="space-y-1">
          <button
            onClick={() => { setCategoryId(undefined); setFilterOpen(false); }}
            className={`w-full text-right px-3 py-2.5 rounded-lg text-sm transition-colors ${!categoryId ? "bg-primary/15 text-primary font-bold border border-primary/30" : "hover:bg-card/60 text-muted-foreground"}`}
          >
            الكل
          </button>
          {loadingCategories
            ? Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-10 w-full rounded-lg" />)
            : categories?.map((cat) => (
              <button
                key={cat.id}
                onClick={() => { setCategoryId(cat.id); setFilterOpen(false); }}
                className={`w-full text-right px-3 py-2.5 rounded-lg text-sm transition-colors flex justify-between items-center ${categoryId === cat.id ? "bg-primary/15 text-primary font-bold border border-primary/30" : "hover:bg-card/60 text-muted-foreground"}`}
              >
                <span>{cat.nameAr}</span>
                <span className="text-xs bg-card px-2 py-0.5 rounded-full">{cat.productCount}</span>
              </button>
            ))}
        </div>
      </div>

      {categoryId && (
        <Button variant="outline" size="sm" className="w-full border-border/50" onClick={() => { setCategoryId(undefined); setSearch(""); }}>
          <X className="h-4 w-4 ml-2" />
          مسح الفلاتر
        </Button>
      )}
    </div>
  );

  return (
    <div className="container px-4 py-8">
      {/* Mobile filter bar */}
      <div className="flex items-center gap-3 mb-6 md:hidden">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="ابحث عن منتج..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pr-10 bg-card/50 border-border/60"
          />
        </div>
        <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className={`shrink-0 border-border/60 ${categoryId ? "border-primary/50 text-primary bg-primary/10" : ""}`}>
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[85vw] max-w-sm bg-background border-border p-6">
            <h2 className="text-lg font-bold mb-6">الفلاتر</h2>
            <FilterContent />
          </SheetContent>
        </Sheet>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar — Desktop only */}
        <aside className="hidden md:block w-64 shrink-0">
          <div className="sticky top-24 space-y-6 bg-card/20 border border-border/40 rounded-xl p-5">
            <FilterContent />
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1 min-w-0">
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-bold">جميع المنتجات</h1>
            <p className="text-muted-foreground mt-1 text-sm">{productsData?.total ?? 0} منتج متاح</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5">
            {loadingProducts
              ? Array(8).fill(0).map((_, i) => <Skeleton key={i} className="aspect-[3/4] w-full rounded-xl" />)
              : productsData?.products.map((product) => (
                <Link key={product.id} href={`/product/${product.id}`}>
                  <Card className="h-full hover:border-primary/60 transition-all cursor-pointer bg-card/50 overflow-hidden group hover:shadow-[0_0_20px_rgba(255,98,0,0.15)]" data-testid={`card-product-${product.id}`}>
                    <div className="aspect-square relative bg-muted overflow-hidden">
                      <img
                        src={product.imageUrl}
                        alt={product.nameAr}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {product.instantDelivery && (
                        <div className="absolute top-2 right-2 bg-primary text-white text-[10px] font-black px-2 py-0.5 rounded shadow">
                          توصيل فوري
                        </div>
                      )}
                    </div>
                    <CardContent className="p-3 md:p-4">
                      <h3 className="font-bold text-sm md:text-base mb-2 truncate">{product.nameAr}</h3>
                      <div className="flex items-center justify-between gap-1 flex-wrap">
                        <span className="text-base font-black text-primary">{product.price} {product.currency}</span>
                        <Button
                          size="sm"
                          className="text-xs bg-primary/10 hover:bg-primary text-primary hover:text-white border border-primary/30 transition-all h-7 px-2"
                        >
                          اشترِ الآن
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
          </div>

          {productsData?.products.length === 0 && (
            <div className="py-20 text-center text-muted-foreground space-y-4">
              <p className="text-lg font-bold">لم يتم العثور على منتجات</p>
              <p className="text-sm">جرب تعديل الفلاتر أو البحث بكلمة أخرى</p>
              <Button variant="outline" onClick={() => { setSearch(""); setCategoryId(undefined); }}>مسح الفلاتر</Button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
