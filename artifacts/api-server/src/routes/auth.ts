import { Router, type IRouter } from "express";
import { LoginBody, RegisterBody } from "@workspace/api-zod";
import { randomUUID } from "crypto";

const router: IRouter = Router();

const users = new Map<string, { id: string; name: string; phone?: string; email?: string; walletBalance: number; avatarUrl?: string }>();

router.post("/auth/login", async (req, res) => {
  try {
    const body = LoginBody.parse(req.body);
    const userId = "user-" + randomUUID().substring(0, 8);
    const user = {
      id: userId,
      name: "المستخدم",
      phone: body.phone ?? undefined,
      email: body.email ?? undefined,
      walletBalance: 50.0,
      avatarUrl: null,
    };
    users.set(userId, user);
    res.json({
      token: "tok-" + randomUUID(),
      user,
    });
  } catch (err) {
    req.log.error({ err }, "Login failed");
    res.status(400).json({ error: "Invalid credentials" });
  }
});

router.post("/auth/register", async (req, res) => {
  try {
    const body = RegisterBody.parse(req.body);
    const userId = "user-" + randomUUID().substring(0, 8);
    const user = {
      id: userId,
      name: body.name,
      phone: body.phone ?? undefined,
      email: body.email ?? undefined,
      walletBalance: 0,
      avatarUrl: null,
    };
    users.set(userId, user);
    res.status(201).json({
      token: "tok-" + randomUUID(),
      user,
    });
  } catch (err) {
    req.log.error({ err }, "Registration failed");
    res.status(400).json({ error: "Registration failed" });
  }
});

export default router;
