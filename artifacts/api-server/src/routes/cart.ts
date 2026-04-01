import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { productsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { AddToCartBody } from "@workspace/api-zod";

const router: IRouter = Router();

const carts: Map<string, { productId: string; quantity: number }[]> = new Map();

function getSessionCart(sessionId: string) {
  if (!carts.has(sessionId)) {
    carts.set(sessionId, []);
  }
  return carts.get(sessionId)!;
}

async function buildCartResponse(items: { productId: string; quantity: number }[]) {
  if (items.length === 0) {
    return { items: [], total: 0, itemCount: 0 };
  }

  const productIds = items.map((i) => i.productId);
  const products = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.id, productIds[0]));

  const allProducts = await Promise.all(
    productIds.map((id) =>
      db.select().from(productsTable).where(eq(productsTable.id, id)).then((r) => r[0])
    )
  );

  const cartItems = items
    .map((item) => {
      const product = allProducts.find((p) => p?.id === item.productId);
      if (!product) return null;
      return {
        productId: item.productId,
        product: {
          ...product,
          price: parseFloat(product.price),
          rating: product.rating ? parseFloat(product.rating) : null,
        },
        quantity: item.quantity,
      };
    })
    .filter(Boolean);

  const total = cartItems.reduce(
    (sum, item) => sum + (item!.product.price * item!.quantity),
    0
  );
  const itemCount = cartItems.reduce((sum, item) => sum + item!.quantity, 0);

  return { items: cartItems, total, itemCount };
}

router.get("/cart", async (req, res) => {
  try {
    const sessionId = (req.headers["x-session-id"] as string) || "default";
    const items = getSessionCart(sessionId);
    const cart = await buildCartResponse(items);
    res.json(cart);
  } catch (err) {
    req.log.error({ err }, "Failed to get cart");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/cart", async (req, res) => {
  try {
    const sessionId = (req.headers["x-session-id"] as string) || "default";
    const body = AddToCartBody.parse(req.body);
    const items = getSessionCart(sessionId);

    const existingIndex = items.findIndex((i) => i.productId === body.productId);
    if (existingIndex >= 0) {
      items[existingIndex].quantity += body.quantity ?? 1;
    } else {
      items.push({ productId: body.productId, quantity: body.quantity ?? 1 });
    }

    const cart = await buildCartResponse(items);
    res.json(cart);
  } catch (err) {
    req.log.error({ err }, "Failed to add to cart");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/cart/:productId", async (req, res) => {
  try {
    const sessionId = (req.headers["x-session-id"] as string) || "default";
    const { productId } = req.params;
    const items = getSessionCart(sessionId);
    const filtered = items.filter((i) => i.productId !== productId);
    carts.set(sessionId, filtered);
    const cart = await buildCartResponse(filtered);
    res.json(cart);
  } catch (err) {
    req.log.error({ err }, "Failed to remove from cart");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
