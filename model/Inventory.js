const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema(
  {
    product: {
      type: Object,
      required: true
    },

    stock: {
      type: Number,
      default: 0
    },

    warehouse: {
      type: String,
      default: "default"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Inventory", inventorySchema);