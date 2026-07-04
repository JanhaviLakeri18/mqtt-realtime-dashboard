const mongoose = require("mongoose");

const deviceSchema = new mongoose.Schema(
  {
    mac: {
      type: String,
    },
    di1: {
      type: Number,
    },
    di2: {
      type: Number,
    },
    di3: {
      type: Number,
    },
    di4: {
      type: Number,
    },
    di5: {
      type: Number,
    },
    di6: {
      type: Number,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Device", deviceSchema);