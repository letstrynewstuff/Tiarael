// import { Router } from "express";
// import * as ctrl from "../controllers/auth.controller.js";
// import { requireAuth } from "../middleware/auth.js";
// import { loginLimiter, registerLimiter } from "../middleware/rateLimit.js";

// const router = Router();

// router.post("/register", registerLimiter, ctrl.register);
// router.post("/login", loginLimiter, ctrl.login);
// router.post("/logout", ctrl.logout);
// router.post("/logout-all", requireAuth, ctrl.logoutAll);
// router.get("/me", requireAuth, ctrl.me);

// export default router;

import { Router } from "express";
import * as ctrl from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { loginLimiter, registerLimiter } from "../middleware/rateLimit.js";

const router = Router();

router.post("/register", registerLimiter, ctrl.register);
router.post("/login", loginLimiter, ctrl.login);
router.post("/admin/login", loginLimiter, ctrl.adminLogin);
router.post("/logout", ctrl.logout);
router.post("/logout-all", requireAuth, ctrl.logoutAll);
router.get("/me", requireAuth, ctrl.me);

export default router;