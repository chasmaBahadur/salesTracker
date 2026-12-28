const express = require("express");
const saleController = require("./../controllers/salesController");
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");
const router = express.Router();

router.use(verifyToken, verifyAdmin);

router
  .route("/")
  .get(saleController.getAllSales)
  .post(saleController.createSale);
router
  .route("/:id")
  .get(saleController.getSale)
  .patch(saleController.updateSale)
  .delete(saleController.deleteSale);

module.exports = router;
