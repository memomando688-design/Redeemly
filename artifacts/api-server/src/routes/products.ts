import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { productsTable } from "@workspace/db/schema";
import { eq, and, ilike, sql } from "drizzle-orm";

const router: IRouter = Router();

router.get("/products", async (req, res) => {
  try {
    const { categoryId, search, featured, page = "1", limit = "20" } = req.query as Record<string, string>;
    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10)));
    const offset = (pageNum - 1) * limitNum;

    const conditions = [];
    if (categoryId) conditions.push(eq(productsTable.categoryId, categoryId));
    if (featured === "true") conditions.push(eq(productsTable.featured, true));
    if (search) conditions.push(ilike(productsTable.nameAr, `%${search}%`));

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const [products, countResult] = await Promise.all([
      db.select().from(productsTable).where(whereClause).limit(limitNum).offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(productsTable).where(whereClause),
    ]);

    const total = Number(countResult[0]?.count ?? 0);
    const totalPages = Math.ceil(total / limitNum);

    const mapped = products.map((p) => ({
      ...p,
      price: parseFloat(p.price),
      rating: p.rating ? parseFloat(p.rating) : null,
    }));

    res.json({ products: mapped, total, page: pageNum, totalPages });
  } catch (err) {
    req.log.error({ err }, "Failed to list products");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/products/featured", async (req, res) => {
  try {
    const products = await db.select().from(productsTable).where(eq(productsTable.featured, true)).limit(12);
    const mapped = products.map((p) => ({
      ...p,
      price: parseFloat(p.price),
      rating: p.rating ? parseFloat(p.rating) : null,
    }));
    res.json(mapped);
  } catch (err) {
    req.log.error({ err }, "Failed to get featured products");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, id));
    if (!product) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    res.json({
      ...product,
      price: parseFloat(product.price),
      rating: product.rating ? parseFloat(product.rating) : null,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get product");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/products/:id/related", async (req, res) => {
  try {
    const { id } = req.params;
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, id));
    if (!product) {
      res.json([]);
      return;
    }
    const related = await db
      .select()
      .from(productsTable)
      .where(and(eq(productsTable.categoryId, product.categoryId), sql`${productsTable.id} != ${id}`))
      .limit(6);
    const mapped = related.map((p) => ({
      ...p,
      price: parseFloat(p.price),
      rating: p.rating ? parseFloat(p.rating) : null,
    }));
    res.json(mapped);
  } catch (err) {
    req.log.error({ err }, "Failed to get related products");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
