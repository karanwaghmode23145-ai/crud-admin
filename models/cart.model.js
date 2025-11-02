const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  quantity: { type: Number, default: 1 },
  user: { type: String, required: true }, // you can replace with userId if you have auth
});

module.exports = mongoose.model("Cart", cartSchema);
