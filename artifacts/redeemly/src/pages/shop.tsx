import { useState } from "react";
import { Link } from "wouter";
import { useListProducts, useListCategories } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Search } from "lucide-react";

export default function Shop() {
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState<string | undefined>();
  
  const { data: productsData, isLoading: loadingProducts } = useListProducts({ search, categoryId });
  const { data: categories, isLoading: loadingCategories } = useListCategories();

  return (
    <div className="container px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0 space-y-6">
          <div>
            <h3 className="text-lg font-bold mb-4">بحث</h3>
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="ابحث..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pr-10 bg-card border-border"
              />
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">الأقسام</h3>
            <div className="space-y-2">
              <button 
                onClick={() => setCategoryId(undefined)}
                className={`w-full text-right px-3 py-2 rounded-md transition-colors ${!categoryId ? 'bg-primary/20 text-primary font-bold' : 'hover:bg-card text-muted-foreground'}`}
              >
                الكل
              </button>
              {loadingCategories ? (
                Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-10 w-full" />)
              ) : categories?.map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => setCategoryId(cat.id)}
                  className={`w-full text-right px-3 py-2 rounded-md transition-colors ${categoryId === cat.id ? 'bg-primary/20 text-primary font-bold' : 'hover:bg-card text-muted-foreground'}`}
                >
                  {cat.nameAr} ({cat.productCount})
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="mb-6">
            <h1 className="text-3xl font-bold">جميع المنتجات</h1>
            <p className="text-muted-foreground mt-2">{productsData?.total || 0} منتج متاح</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {loadingProducts ? (
              Array(8).fill(0).map((_, i) => <Skeleton key={i} className="h-80 w-full rounded-xl" />)
            ) : productsData?.products.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`}>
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
            ))}
          </div>
          
          {productsData?.products.length === 0 && (
            <div className="py-20 text-center text-muted-foreground">
              لم يتم العثور على منتجات تطابق بحثك.
            </div>
          )}
        </main>
      </div>
    </div>
  );
}