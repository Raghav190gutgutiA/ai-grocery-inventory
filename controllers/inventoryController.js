const Inventory = require("../model/Inventory");

exports.createInventory = async (req, res) => {
  try {

    const inventory = await Inventory.create({
      product: req.body.product,
      stock: req.body.stock,
      warehouse: req.body.warehouse
    });

    res.status(201).json(inventory);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};

exports.getInventories = async (req, res) => {
  try {

    const inventories = await Inventory.find();

    res.json(inventories);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};

exports.getInventoryByProductId = async (req, res) => {
  try {

    const inventory = await Inventory.findOne({
      "product._id": req.params.productId
    });

    if (!inventory) {
      return res.status(404).json({
        message: "Inventory not found"
      });
    }

    res.json(inventory);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};

exports.updateStock = async (req, res) => {
  try {

    const inventory = await Inventory.findOneAndUpdate(
      {
        "product._id": req.params.productId
      },
      {
        stock: req.body.stock
      },
      {
        new: true
      }
    );

    if (!inventory) {
      return res.status(404).json({
        message: "Inventory not found"
      });
    }

    res.json(inventory);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};

exports.deleteInventory = async (req, res) => {
  try {

    await Inventory.findOneAndDelete({
      "product._id": req.params.productId
    });

    res.json({
      message: "Inventory deleted"
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};