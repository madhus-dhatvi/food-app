const express=require('express');
const router=express.Router();
const User = require("../models/User");
const Cart = require("../models/Cart");

router.post("/save", async (req, res) => {
  try {
    const { userId, items } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const cart = new Cart({
      userId,
      userName: user.fullName,   // saved with user name
      items,
    });

    await cart.save();

    res.json({ message: "Cart saved successfully", cart });
  } catch (error) {
    console.error("Error saving cart:", error);
    res.status(500).json({ message: "Server error" });
  }
});
module.exports=router;