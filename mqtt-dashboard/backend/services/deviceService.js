const deviceRepository = require("../repositories/deviceRepository");

/**
 * Save MQTT device data
 * Save only when DI1 value changes.
 */
const saveDeviceData = async (deviceData) => {
  // Get latest record from MongoDB
  const latestDevice = await deviceRepository.findLatest();

  // First record → Save it
  if (!latestDevice) {
    return await deviceRepository.save(deviceData);
  }

  // DI1 didn't change → Don't save
  if (latestDevice.di1 === deviceData.di1) {
    console.log("⏩ DI1 unchanged. Skipping save...");
    return null;
  }

  // DI1 changed → Save new record
  console.log(
    `🔄 DI1 Changed: ${latestDevice.di1} → ${deviceData.di1}`
  );

  return await deviceRepository.save(deviceData);
};

/**
 * Get latest device record
 */
const getLatestDevice = async () => {
  const device = await deviceRepository.findLatest();

  if (!device) {
    throw new Error("No device data found.");
  }

  return device;
};

/**
 * Get latest device history
 */
const getDeviceHistory = async (limit = 300) => {
  return await deviceRepository.findHistory(limit);
};

module.exports = {
  saveDeviceData,
  getLatestDevice,
  getDeviceHistory,
};