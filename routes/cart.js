const express = require("express");
const router = express.Router();
const Cart = require("../models/cart.model");
const Product = require("../models/product.model");

// Add product to cart
router.post("/add", async (req, res) => {
  try {
    const { productId, quantity, user } = req.body;

    if (!productId || !user) return res.status(400).json({ message: "Product and user are required" });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Check if already in cart
    let cartItem = await Cart.findOne({ product: productId, user });
    if (cartItem) {
      cartItem.quantity += quantity || 1;
    } else {
      cartItem = new Cart({ product: productId, quantity: quantity || 1, user });
    }

    await cartItem.save();
    res.json({ message: "Product added to cart", cartItem });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get cart for a user
router.get("/:user", async (req, res) => {
  try {
    const cartItems = await Cart.find({ user: req.params.user }).populate("product");
    res.json(cartItems);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Remove product from cart
router.delete("/:id", async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.json({ message: "Product removed from cart" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
