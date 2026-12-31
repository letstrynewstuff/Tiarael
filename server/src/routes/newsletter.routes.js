import { Router } from "express";
import * as ctrl from "../controllers/newsletter.controller.js";
import { newsletterLimiter } from "../middleware/rateLimit.js";

const router = Router();

router.post("/subscribe", newsletterLimiter, ctrl.subscribe);
router.get("/confirm", ctrl.confirmPage);
router.post("/confirm", ctrl.confirm);
router.get("/unsubscribe", ctrl.unsubscribePage);
router.post("/unsubscribe", ctrl.unsubscribe);

export default router;
