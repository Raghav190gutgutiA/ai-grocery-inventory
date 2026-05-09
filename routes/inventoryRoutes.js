const router = require("express").Router();

const {
  createInventory,
  getInventories,
  getInventoryByProductId,
  updateStock,
  deleteInventory
} = require("../controllers/inventoryController");

router.post("/", createInventory);

router.get("/", getInventories);

router.get("/:productId", getInventoryByProductId);

router.put("/stock/:productId", updateStock);

router.delete("/:productId", deleteInventory);

module.exports = router;