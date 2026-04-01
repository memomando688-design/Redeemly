import { useGetCart, useCreateOrder, getGetCartQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Trash2, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useQueryClient } from "@tanstack/react-query";

export default function Cart() {
  const { data: cart, isLoading } = useGetCart();
  const createOrder = useCreateOrder();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [paymentMethod, setPaymentMethod] = useState("credit_card");
  const [isSuccess, setIsSuccess] = useState(false);
  const queryClient = useQueryClient();

  const handleCheckout = () => {
    createOrder.mutate({ data: { paymentMethod } }, {
      onSuccess: (order) => {
        setIsSuccess(true);
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey() });
        setTimeout(() => {
          setLocation(`/dashboard`);
        }, 3000);
      },
      onError: () => {
        toast({ title: "خطأ", description: "لم نتمكن من إتمام الطلب", variant: "destructive" });
      }
    });
  };

  if (isLoading) return <div className="container py-8"><Skeleton className="h-64 w-full" /></div>;

  return (
    <div className="container px-4 py-8 relative">
      <AnimatePresence>
        {isSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.5, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              className="flex flex-col items-center p-8 bg-card rounded-2xl border border-primary glow-orange"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
              >
                <CheckCircle2 className="w-24 h-24 text-primary mb-6" />
              </motion.div>
              <h2 className="text-3xl font-bold mb-2">تم الطلب بنجاح!</h2>
              <p className="text-muted-foreground">جاري تحويلك إلى لوحة التحكم...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <h1 className="text-3xl font-bold mb-8">سلة المشتريات</h1>
      
      {!cart || cart.items.length === 0 ? (
        <div className="py-20 text-center space-y-6">
          <h2 className="text-2xl font-bold">السلة فارغة</h2>
          <Link href="/shop"><Button size="lg" className="hover-glow-orange">تصفح المنتجات</Button></Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.items.map((item) => (
              <Card key={item.productId} className="bg-card border-border">
                <CardContent className="p-4 flex items-center gap-4">
                  <img src={item.product.imageUrl} className="w-20 h-20 rounded-md object-cover" alt="" />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{item.product.nameAr}</h3>
                    <p className="text-primary font-bold">{item.product.price} {item.product.currency}</p>
                  </div>
                  <div className="font-bold text-xl px-4">x{item.quantity}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div>
            <Card className="bg-card/50 border-border sticky top-24">
              <CardContent className="p-6 space-y-6">
                <h3 className="text-xl font-bold">ملخص الطلب</h3>
                <div className="flex justify-between font-bold text-lg">
                  <span>المجموع:</span>
                  <span className="text-primary">{cart.total} USD</span>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold">طريقة الدفع:</h4>
                  <select 
                    className="w-full bg-background border border-border rounded-md p-3 text-foreground"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  >
                    <option value="credit_card">بطاقة ائتمان</option>
                    <option value="vodafone_cash">فودافون كاش</option>
                    <option value="fawry">فوري</option>
                  </select>
                </div>

                <Button 
                  className="w-full h-12 text-lg hover-glow-orange font-bold"
                  onClick={handleCheckout}
                  disabled={createOrder.isPending}
                >
                  {createOrder.isPending ? "جاري المعالجة..." : "إتمام الدفع"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}