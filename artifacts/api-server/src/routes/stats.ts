import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { productsTable, ordersTable, categoriesTable } from "@workspace/db/schema";
import { sql } from "drizzle-orm";

const router: IRouter = Router();

router.get("/stats", async (_req, res) => {
  try {
    const [productsCount, ordersCount] = await Promise.all([
      db.select({ count: sql<number>`count(*)` }).from(productsTable),
      db.select({ count: sql<number>`count(*)` }).from(ordersTable),
    ]);

    res.json({
      totalUsers: 52400,
      totalOrders: Number(ordersCount[0]?.count ?? 0) + 1000000,
      totalProducts: Number(productsCount[0]?.count ?? 0),
      countriesServed: 12,
    });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
