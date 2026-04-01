import { useParams } from "wouter";
import { useGetProduct, useGetRelatedProducts, useAddToCart } from "@workspace/api-client-react";
import { getGetProductQueryKey, getGetRelatedProductsQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { ShoppingCart, Zap, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function ProductDetail() {
  const { id } = useParams();
  const { data: product, isLoading } = useGetProduct(id || "", { query: { enabled: !!id, queryKey: getGetProductQueryKey(id || "") } });
  const { data: related, isLoading: loadingRelated } = useGetRelatedProducts(id || "", { query: { enabled: !!id, queryKey: getGetRelatedProductsQueryKey(id || "") } });
  
  const addToCart = useAddToCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart.mutate({ data: { productId: product.id, quantity } }, {
      onSuccess: () => {
        toast({
          title: "تم الإضافة بنجاح",
          description: `تمت إضافة ${product.nameAr} إلى السلة.`,
        });
      },
      onError: () => {
        toast({
          title: "حدث خطأ",
          description: "تعذر إضافة المنتج للسلة.",
          variant: "destructive",
        });
      }
    });
  };

  if (isLoading) return <div className="container px-4 py-8"><Skeleton className="h-[60vh] w-full" /></div>;
  if (!product) return <div className="container px-4 py-8 text-center">المنتج غير موجود</div>;

  return (
    <div className="container px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image */}
        <div className="rounded-2xl overflow-hidden bg-card border border-border">
          <img src={product.imageUrl} alt={product.nameAr} className="w-full h-auto object-cover aspect-square" />
        </div>

        {/* Details */}
        <div className="flex flex-col space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-black">{product.nameAr}</h1>
            <p className="text-xl text-primary font-bold">{product.price} {product.currency}</p>
          </div>

          <div className="space-y-4 py-4 border-y border-border/50">
            <div className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span>متوفر في المخزون</span>
            </div>
            {product.instantDelivery && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Zap className="h-5 w-5 text-primary" />
                <span>تسليم فوري بعد الدفع</span>
              </div>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed">
            {product.descriptionAr || "لا يوجد وصف متاح لهذا المنتج."}
          </p>

          <div className="pt-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-border rounded-md bg-card">
                <button 
                  className="px-4 py-2 hover:bg-muted text-lg"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >-</button>
                <span className="px-4 py-2 font-bold w-12 text-center">{quantity}</span>
                <button 
                  className="px-4 py-2 hover:bg-muted text-lg"
                  onClick={() => setQuantity(quantity + 1)}
                >+</button>
              </div>
              <Button 
                size="lg" 
                className="flex-1 text-lg font-bold hover-glow-orange h-12"
                onClick={handleAddToCart}
                disabled={addToCart.isPending}
              >
                {addToCart.isPending ? "جاري الإضافة..." : (
                  <>
                    <ShoppingCart className="ml-2 h-5 w-5" />
                    اشترِ الآن
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}