import { Router } from "express";
import * as ctrl from "../controllers/admin.controller.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { uploadImages } from "../middleware/upload.js";
import {  uploadCover } from "../middleware/upload.js";

const router = Router();

router.use(requireAuth, requireAdmin); // everything below is admin-only

router.get("/stats", ctrl.getStats);
router.get("/users", ctrl.getUsers);
router.get("/orders", ctrl.listOrders);
router.patch("/orders/:id/status", ctrl.setOrderStatus);
router.post("/outfits", uploadImages, ctrl.createOutfit);
router.delete("/outfits/:id", ctrl.deleteOutfit);
router.put("/hidden/:id", ctrl.hideBuiltIn);
router.delete("/hidden/:id", ctrl.restoreBuiltIn);
router.post("/blog", uploadCover, ctrl.createPost);
router.delete("/blog/:id", ctrl.deletePost);
router.get("/chats", ctrl.listChats);
router.get("/chats/:id", ctrl.getChat);
router.post("/chats/:id/messages", ctrl.replyChat);
router.patch("/chats/:id/read", ctrl.markChatRead);

export default router;
