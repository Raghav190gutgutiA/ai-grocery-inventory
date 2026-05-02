const Inventory = require("../model/Inventory");


exports.getInventory = async (req, res) => {
  try {
    const item = await Inventory.findOne({ productId: req.params.productId });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.updateStock = async (req, res) => {
  try {
    const { productId, stock } = req.body;

    const updated = await Inventory.findOneAndUpdate(
      { productId },
      { $set: { stock } },
      { new: true, upsert: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.decreaseStock = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const item = await Inventory.findOne({ productId });

    if (!item || item.stock < quantity) {
      return res.status(400).json({ message: "Insufficient stock" });
    }

    item.stock -= quantity;
    await item.save();

    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};