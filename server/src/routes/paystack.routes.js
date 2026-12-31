import { Router } from "express";
import rateLimit from "express-rate-limit";
import * as ctrl from "../controllers/paystack.controller.js";

const router = Router();

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests." },
});

router.get("/config", limiter, ctrl.getConfig);
router.get("/verify", limiter, ctrl.verify);

export default router;
