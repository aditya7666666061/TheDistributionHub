import User from "../models/User.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const adminStats = async (req, res, next) => {
  try {
    const totalOrders = await Order.countDocuments();

    const totalSalesAgg = await Order.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$totals.grand_total" }
        }
      }
    ]);

    const totalSales = totalSalesAgg[0]?.total || 0;

    const topProducts = await Order.aggregate([
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.product",
          qty: { $sum: "$items.quantity" },
          revenue: { $sum: { $multiply: ["$items.quantity", "$items.price"] } }
        }
      },
      { $sort: { revenue: -1 } },
      { $limit: 5 }
    ]);

    const lowStockAlerts = await Product.find({
      "inventory.track_stock": true,
      "inventory.stock": { $lte: 10 }
    }).select("name inventory pricing");

    res.json({
      totalOrders,
      totalSales,
      topProducts,
      lowStockAlerts
    });
  } catch (err) {
    next(err);
  }
};

export const listUsers = async (req, res, next) => {
  try {
    const users = await User.find({}).select("name email role isBlocked").sort({ createdAt: -1 });
    res.json({ results: users });
  } catch (err) {
    next(err);
  }
};

export const setUserBlocked = async (req, res, next) => {
  try {
    const { isBlocked } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isBlocked },
      { new: true }
    );

    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

