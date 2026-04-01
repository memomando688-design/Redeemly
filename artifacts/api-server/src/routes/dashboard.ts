import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { ordersTable } from "@workspace/db/schema";
import { sql } from "drizzle-orm";

const router: IRouter = Router();

router.get("/dashboard/summary", async (req, res) => {
  try {
    const [ordersResult, recentOrders] = await Promise.all([
      db.select({ count: sql<number>`count(*)` }).from(ordersTable),
      db.select().from(ordersTable).orderBy(ordersTable.createdAt).limit(5),
    ]);

    const total = Number(ordersResult[0]?.count ?? 0);
    const mappedOrders = recentOrders.reverse().map((o) => ({
      ...o,
      total: parseFloat(o.total),
      items: o.items as any[],
      codes: o.codes as string[],
    }));

    res.json({
      user: {
        id: "user-demo",
        name: "المستخدم",
        phone: "+966501234567",
        email: null,
        walletBalance: 50.0,
        avatarUrl: null,
      },
      totalOrders: total,
      completedOrders: total,
      walletBalance: 50.0,
      recentOrders: mappedOrders,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get dashboard summary");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
