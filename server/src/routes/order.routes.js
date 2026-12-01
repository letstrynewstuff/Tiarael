import { Router } from "express";
import rateLimit from "express-rate-limit";
import * as ctrl from "../controllers/order.controller.js";
import { optionalAuth } from "../middleware/auth.js";

const router = Router();

const orderLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many orders. Please try again later." },
});

router.post("/", orderLimiter, optionalAuth, ctrl.create);

export default router;
