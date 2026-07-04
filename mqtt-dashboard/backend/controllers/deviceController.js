const deviceService = require("../services/deviceService");

/**
 * GET /api/device/latest
 */
const getLatestDevice = async (req, res) => {
  try {
    const latestDevice = await deviceService.getLatestDevice();

    res.status(200).json(latestDevice);
  } catch (error) {
    console.error(error);

    if (error.message === "No device data found.") {
      return res.status(404).json({
        message: error.message,
      });
    }

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

/**
 * GET /api/device/history
 */
const getDeviceHistory = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 300;

    const history = await deviceService.getDeviceHistory(limit);

    res.status(200).json(history);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  getLatestDevice,
  getDeviceHistory,
};