// models/Address.js
const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema({
  name: String,
  address: String,
  city: String,
  phone: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Address", addressSchema);
