import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { adminMiddleware } from "../middleware/adminMiddleware.js";
import {
  createOrder,
  myOrders,
  adminAllOrders,
  updateOrderStatus
} from "../controllers/orderController.js";

const router = Router();

router.post("/", authMiddleware, createOrder);
router.get("/my", authMiddleware, myOrders);

router.get("/admin/all", authMiddleware, adminMiddleware, adminAllOrders);
router.patch("/admin/:id/status", authMiddleware, adminMiddleware, updateOrderStatus);

export default router;

