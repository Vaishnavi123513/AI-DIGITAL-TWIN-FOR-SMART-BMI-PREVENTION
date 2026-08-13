const express = require("express");
const { syncTwin, getTwin } = require("../controllers/twinController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.use(protect);
router.post("/sync", syncTwin);
router.get("/", getTwin);

module.exports = router;
