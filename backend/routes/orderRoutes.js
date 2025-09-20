const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Payment = require("../models/Payment");

router.post("/place", async (req, res) => {
  try {
    const { items, customer, payment, subtotal, deliveryFee, totalAmount } = req.body;

    if (!items || !customer || !payment) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    const finalAmount = totalAmount || (subtotal + deliveryFee);

    // Create payment
    const newPayment = new Payment({
      method: payment.method,
      status: payment.method === "cod" ? "pending" : (payment.status || "success"),
      amount: finalAmount,
    });

    await newPayment.save();

    // Create order
    const newOrder = new Order({
      items,
      customer,
      payment: {
        method: newPayment.method,
        status: newPayment.status,
        transactionId: newPayment.transactionId || null,
      },
      subtotal,
      deliveryFee,
      totalAmount: finalAmount,
    });

    await newOrder.save();

    res.json({ success: true, order: newOrder, payment: newPayment });
  } catch (error) {
    console.error("Order Error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
