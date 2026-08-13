const express = require("express");
const { addRecord, getRecords, deleteRecord, getLatest } = require("../controllers/bmiController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.use(protect);
router.post("/", addRecord);
router.get("/", getRecords);
router.get("/latest", getLatest);
router.delete("/:id", deleteRecord);

module.exports = router;
