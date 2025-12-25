const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema({
  name: String,
  quantity: Number,
  threshold: Number,
  lastSoldAt: Date
});

module.exports = mongoose.model("Inventory", inventorySchema);
