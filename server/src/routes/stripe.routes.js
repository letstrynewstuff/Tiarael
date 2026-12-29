import express, { Router } from "express";
import * as ctrl from "../controllers/stripe.controller.js";

const router = Router();

// Stripe's signature check needs the EXACT raw bytes, so this route parses the
// body as raw. That is why this router must be mounted BEFORE express.json().
router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  ctrl.webhook,
);

router.get("/session-status", ctrl.sessionStatus);

export default router;
