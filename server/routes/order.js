import express from "express";
import {
  placeOrder,
  getMyOrders,
  getAllOrders,
  getDashboardStats,
} from "../controllers/orderController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/place", authMiddleware, placeOrder);
router.get("/my-orders", authMiddleware, getMyOrders);
router.get("/all", authMiddleware, getAllOrders);
router.get("/dashboard-stats", authMiddleware, getDashboardStats);

export default router;
