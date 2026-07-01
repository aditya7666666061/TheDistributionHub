import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { adminMiddleware } from "../middleware/adminMiddleware.js";
import {
  adminStats,
  listUsers,
  setUserBlocked
} from "../controllers/adminController.js";

const router = Router();

router.get("/stats", authMiddleware, adminMiddleware, adminStats);
router.get("/users", authMiddleware, adminMiddleware, listUsers);
router.patch("/users/:id/block", authMiddleware, adminMiddleware, setUserBlocked);

export default router;

