const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  items: [
    {
      name: String,
      price: Number,
      qty: Number,
      image: String,
    },
  ],
  customer: {
    name: String,
    address: String,
    city: String,
    phone: String,
  },
  payment: {
    method: String,
    status: { type: String, default: "pending" },
    transactionId: String, // optional
  },
  subtotal: Number,
  deliveryFee: Number,
  totalAmount: Number,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Order", orderSchema);
