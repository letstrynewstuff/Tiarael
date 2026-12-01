import { Router } from "express";
import * as ctrl from "../controllers/cart.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);
router.get("/", ctrl.getCart);
router.put("/items", ctrl.setItem); // quantity 0 removes the item
router.post("/merge", ctrl.merge);
router.delete("/", ctrl.clear);

export default router;
