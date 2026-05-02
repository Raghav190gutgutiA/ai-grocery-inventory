const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    unique: true
  },
  stock: {
    type: Number,
    default: 0
  },
  warehouse: {
    type: String,
    default: "default"
  }
}, { timestamps: true });

module.exports = mongoose.model("Inventory", inventorySchema);