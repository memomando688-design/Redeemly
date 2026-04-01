import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { ordersTable, productsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { CreateOrderBody } from "@workspace/api-zod";
import { randomUUID } from "crypto";

const router: IRouter = Router();

const carts: Map<string, { productId: string; quantity: number }[]> = new Map();

router.get("/orders", async (req, res) => {
  try {
    const orders = await db
      .select()
      .from(ordersTable)
      .orderBy(ordersTable.createdAt)
      .limit(50);
    const mapped = orders.map((o) => ({
      ...o,
      total: parseFloat(o.total),
      items: o.items as any[],
      codes: o.codes as string[],
    }));
    res.json(mapped.reverse());
  } catch (err) {
    req.log.error({ err }, "Failed to list orders");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/orders", async (req, res) => {
  try {
    const body = CreateOrderBody.parse(req.body);
    const sessionId = (req.headers["x-session-id"] as string) || "default";

    const orderId = randomUUID();
    const total = Math.random() * 50 + 5;
    const codes = [Math.random().toString(36).substring(2, 14).toUpperCase()];

    const [order] = await db
      .insert(ordersTable)
      .values({
        id: orderId,
        status: "completed",
        items: [],
        total: total.toFixed(2),
        paymentMethod: body.paymentMethod,
        codes,
      })
      .returning();

    res.status(201).json({
      ...order,
      total: parseFloat(order.total),
      items: order.items as any[],
      codes: order.codes as string[],
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create order");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/orders/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [order] = await db.select().from(ordersTable).where(eq(ordersTable.id, id));
    if (!order) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    res.json({
      ...order,
      total: parseFloat(order.total),
      items: order.items as any[],
      codes: order.codes as string[],
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get order");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
