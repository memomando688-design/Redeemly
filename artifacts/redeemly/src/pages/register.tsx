import { useState } from "react";
import { useRegister } from "@workspace/api-client-react";
import { useAuth } from "@/hooks/use-auth";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const registerMutation = useRegister();
  const { login } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerMutation.mutate({ data: { name, email, password } }, {
      onSuccess: (res) => {
        login(res.token);
        toast({ title: "تم إنشاء الحساب بنجاح!" });
        setLocation("/dashboard");
      },
      onError: () => {
        toast({ title: "خطأ", description: "تعذر إنشاء الحساب", variant: "destructive" });
      }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md p-8 rounded-2xl bg-card border border-border shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-primary glow-orange rounded-full" />
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-primary mb-2 flex justify-center items-center gap-2">
            ⚡ ريديملي
          </h1>
          <p className="text-muted-foreground">إنشاء حساب جديد</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">الاسم</label>
            <Input 
              required 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-background border-border h-12"
              placeholder="محمد أحمد"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">البريد الإلكتروني</label>
            <Input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-background border-border h-12"
              placeholder="name@example.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">كلمة المرور</label>
            <Input 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-background border-border h-12"
              placeholder="••••••••"
            />
          </div>
          
          <Button 
            type="submit" 
            className="w-full h-12 text-lg mt-4 hover-glow-orange"
            disabled={registerMutation.isPending}
          >
            {registerMutation.isPending ? "جاري الإنشاء..." : "إنشاء حساب"}
          </Button>
        </form>

        <p className="text-center mt-6 text-muted-foreground text-sm">
          لديك حساب بالفعل؟ <Link href="/login" className="text-primary hover:underline">سجل دخولك</Link>
        </p>
      </motion.div>
    </div>
  );
}