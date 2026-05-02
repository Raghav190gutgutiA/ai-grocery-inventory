const router = require("express").Router();
const {
  getInventory,
  updateStock,
  decreaseStock
} = require("../controllers/inventoryController");


router.get("/:productId", getInventory);


router.put("/update", updateStock);

router.post("/decrease", decreaseStock);

module.exports = router;