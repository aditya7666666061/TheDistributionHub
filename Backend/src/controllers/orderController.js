import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const createOrder = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { items, payment, shippingAddress } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "items are required" });
    }

    // Calculate totals from product price if not provided
    const enriched = await Promise.all(
      items.map(async (it) => {
        const product = await Product.findById(it.product);
        if (!product) throw new Error("Invalid product in items");

        const price = it.price ?? product.pricing?.selling_price ?? 0;
        return {
          product: product._id,
          sku: product.sku,
          name: product.name,
          variant: it.variant || undefined,
          quantity: it.quantity,
          price
        };
      })
    );

    const subtotal = enriched.reduce((sum, i) => sum + i.quantity * i.price, 0);

    const order = await Order.create({
      user: userId,
      items: enriched,
      payment,
      shippingAddress,
      totals: {
        subtotal,
        discount: 0,
        tax: 0,
        grand_total: subtotal
      }
    });

    res.status(201).json({ order });
  } catch (err) {
    next(err);
  }
};

export const myOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json({ results: orders });
  } catch (err) {
    next(err);
  }
};

export const adminAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({}).populate("user", "name email role").sort({ createdAt: -1 });
    res.json({ results: orders });
  } catch (err) {
    next(err);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ order });
  } catch (err) {
    next(err);
  }
};

