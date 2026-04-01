import { Router, type IRouter } from "express";
import healthRouter from "./health";
import categoriesRouter from "./categories";
import productsRouter from "./products";
import statsRouter from "./stats";
import cartRouter from "./cart";
import ordersRouter from "./orders";
import authRouter from "./auth";
import dashboardRouter from "./dashboard";

const router: IRouter = Router();

router.use(healthRouter);
router.use(categoriesRouter);
router.use(productsRouter);
router.use(statsRouter);
router.use(cartRouter);
router.use(ordersRouter);
router.use(authRouter);
router.use(dashboardRouter);

export default router;
