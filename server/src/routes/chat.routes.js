import { Router } from "express";
import rateLimit from "express-rate-limit";
import * as ctrl from "../controllers/chat.controller.js";
import { optionalAuth } from "../middleware/auth.js";

const router = Router();

const sendLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "You are sending messages too quickly. Please wait a moment.",
  },
});

const readLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests." },
});

router.get("/", readLimiter, optionalAuth, ctrl.getMine);
router.post("/messages", sendLimiter, optionalAuth, ctrl.send);

export default router;
