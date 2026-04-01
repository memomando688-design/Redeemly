import { useGetDashboardSummary } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { useEffect } from "react";

export default function Dashboard() {
  const { isAuthenticated, logout } = useAuth();
  const [, setLocation] = useLocation();
  const { data: summary, isLoading } = useGetDashboardSummary({ query: { enabled: isAuthenticated } });

  useEffect(() => {
    if (!isAuthenticated) setLocation("/login");
  }, [isAuthenticated, setLocation]);

  if (isLoading) return <div className="container py-8"><Skeleton className="h-[400px] w-full" /></div>;
  if (!summary) return null;

  return (
    <div className="container px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">لوحة التحكم</h1>
        <button onClick={logout} className="text-destructive hover:underline">تسجيل الخروج</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-card border-border">
          <CardHeader><CardTitle>الرصيد</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold text-primary">{summary.walletBalance} USD</p></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader><CardTitle>إجمالي الطلبات</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold">{summary.totalOrders}</p></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader><CardTitle>الطلبات المكتملة</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold text-green-500">{summary.completedOrders}</p></CardContent>
        </Card>
      </div>

      <h2 className="text-2xl font-bold mb-4">أحدث الطلبات</h2>
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <table className="w-full text-right">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="p-4 font-semibold">رقم الطلب</th>
              <th className="p-4 font-semibold">التاريخ</th>
              <th className="p-4 font-semibold">القيمة</th>
              <th className="p-4 font-semibold">الحالة</th>
            </tr>
          </thead>
          <tbody>
            {summary.recentOrders.map(order => (
              <tr key={order.id} className="border-b border-border/50">
                <td className="p-4">{order.id.slice(0, 8)}...</td>
                <td className="p-4">{new Date(order.createdAt).toLocaleDateString('ar-EG')}</td>
                <td className="p-4 text-primary font-bold">{order.total}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-sm ${order.status === 'completed' ? 'bg-green-500/20 text-green-500' : 'bg-orange-500/20 text-orange-500'}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {summary.recentOrders.length === 0 && (
          <div className="p-8 text-center text-muted-foreground">لا توجد طلبات سابقة.</div>
        )}
      </div>
    </div>
  );
}