const express = require("express");
const router = express.Router();
const batchController = require("../controllers/batchController");
const { auth, admin } = require("../Middleware/auth");

router.post("/create", auth, admin, batchController.createBatch);
router.get("/all", auth, admin, batchController.getAllBatches);
router.get(
  "/students/:batchNo",
  auth,
  admin,
  batchController.getBatchStudents
);
router.delete("/:id", auth, admin, batchController.deleteBatch);

module.exports = router;
