const express = require("express");
const Address = require("../models/Address");
const router = express.Router();

// POST /api/address/save
router.post("/save", async (req, res) => {
  try {
    console.log("📥 Incoming data:", req.body);

    const { name, address, city, phone } = req.body;
    if (!name || !address || !city || !phone) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newAddress = new Address({ name, address, city, phone });
    await newAddress.save();

    res.status(201).json({ message: "Address saved successfully", address: newAddress });
  } catch (err) {
    console.error("❌ Error saving address:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
