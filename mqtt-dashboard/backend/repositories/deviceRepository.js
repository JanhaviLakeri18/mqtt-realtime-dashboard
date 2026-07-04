const Device = require("../models/Device");

/**
 * Save a new device record
 */
const save = async (deviceData) => {
  const device = new Device(deviceData);
  return await device.save();
};

/**
 * Get latest device record
 */
const findLatest = async () => {
  return await Device.findOne().sort({ createdAt: -1 });
};

/**
 * Get latest N records
 */
const findHistory = async (limit = 100) => {
  return await Device.find()
    .sort({ createdAt: -1 })
    .limit(limit);
};

module.exports = {
  save,
  findLatest,
  findHistory,
};