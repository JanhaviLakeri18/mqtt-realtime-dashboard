const express = require("express");
const router = express.Router();

// Import controller functions
const {
  getLatestDevice,
  getDeviceHistory,
} = require("../controllers/deviceController");

// GET /api/device/latest
router.get("/latest", getLatestDevice);

// GET /api/device/history
router.get("/history", getDeviceHistory);

module.exports = router;