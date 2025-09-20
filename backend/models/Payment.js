const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  method: { type: String, required: true },  
  status: { type: String, default: "pending" }, 
  transactionId: { type: String }, 
  amount: { type: Number, required: true }, // amount must always be sent
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Payment", paymentSchema);
