import Order from "../models/order.js";
import Product from "../models/product.js";

export const placeOrder = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const product = await Product.findById(productId);
    if (!product)
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    if (product.stock < quantity)
      return res
        .status(400)
        .json({ success: false, message: "Insufficient stock" });

    const totalPrice = product.price * quantity;
    product.stock -= quantity;
    await product.save();

    const order = new Order({
      user: req.user._id,
      product: productId,
      productName: product.name, // ← save name at order time
      productPrice: product.price, // ← save price at order time
      quantity,
      totalPrice,
      status: "delivered",
    });
    await order.save();

    res.status(201).json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.status(200).json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
export const getDashboardStats = async (req, res) => {
  try {
    const Product = (await import("../models/product.js")).default;
    const Order = (await import("../models/order.js")).default;

    const products = await Product.find().populate("category", "CategoryName");
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayOrders = await Order.find({ createdAt: { $gte: today } });
    const allOrders = await Order.find();

    const totalProducts = products.length;
    const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
    const ordersToday = todayOrders.length;
    const revenue = allOrders.reduce((sum, o) => sum + o.totalPrice, 0);
    const outOfStock = products.filter((p) => p.stock === 0);
    const lowStock = products.filter((p) => p.stock > 0 && p.stock < 10);

    const productSales = {};
    allOrders.forEach((o) => {
      const name = o.productName;
      if (name) productSales[name] = (productSales[name] || 0) + o.quantity;
    });
    const highestSaleProduct = products
      .map((p) => ({ ...p._doc, sold: productSales[p.name] || 0 }))
      .sort((a, b) => b.sold - a.sold)[0];

    res.status(200).json({
      success: true,
      totalProducts,
      totalStock,
      ordersToday,
      revenue,
      outOfStock,
      lowStock,
      highestSaleProduct,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
