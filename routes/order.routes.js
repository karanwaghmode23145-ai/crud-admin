const express = require("express");
const router = express.Router();
const Order = require("../models/order.model");
const Product = require("../models/product.model");

// Create a new order (Buy Now)
router.post("/buy", async (req, res) => {
  try {
    const { productId, quantity, buyerName, buyerEmail } = req.body;

    if (!productId || !quantity || !buyerName || !buyerEmail) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });
    if (product.stock < quantity) return res.status(400).json({ message: "Not enough stock" });

    // Reduce stock
    product.stock -= quantity;
    await product.save();

    const order = new Order({
      product: productId,
      quantity,
      buyerName,
      buyerEmail,
      totalPrice: product.price * quantity,
    });

    await order.save();
    res.status(201).json({ message: "Order placed successfully", order });
  } catch (error) {
    console.error("Error placing order:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get all orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().populate("product");
    res.json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
