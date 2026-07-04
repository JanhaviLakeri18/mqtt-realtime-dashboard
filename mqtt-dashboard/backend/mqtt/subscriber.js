console.log("📢 subscriber.js loaded");

const mqtt = require("mqtt");
const deviceService = require("../services/deviceService");
const { getIO } = require("../socket");

const client = mqtt.connect(process.env.MQTT_URL);

// =========================
// MQTT Connection Events
// =========================
client.on("connect", () => {
  console.log("✅ Connected to MQTT Broker");

  client.subscribe(process.env.MQTT_TOPIC, (err) => {
    if (err) {
      console.log("❌ Subscription Error:", err.message);
    } else {
      console.log(`📡 Subscribed to ${process.env.MQTT_TOPIC}`);
    }
  });
});

client.on("error", (err) => {
  console.log("❌ MQTT Error:", err.message);
});

client.on("offline", () => {
  console.log("⚠️ MQTT Client Offline");
});

client.on("reconnect", () => {
  console.log("🔄 Reconnecting to MQTT...");
});

client.on("close", () => {
  console.log("❌ MQTT Connection Closed");
});

// =========================
// Receive MQTT Messages
// =========================
client.on("message", async (topic, message) => {
  try {
    const payload = JSON.parse(message.toString());

    console.log("\n======================================");
    console.log("📩 MQTT MESSAGE RECEIVED");
    console.log("======================================");

    const ioData = payload.data.io;
    const modbus = payload.data.modbus[0];

    console.log("IO DI1      :", ioData.di1);
    console.log("MODBUS DI1  :", modbus.di1);

    console.log("IO DI2      :", ioData.di2);
    console.log("MODBUS DI2  :", modbus.di2);

    console.log("--------------------------------------");

    // Save through Service Layer
    const saved = await deviceService.saveDeviceData({
      mac: payload.data.mac,
      di1: modbus.di1,
      di2: modbus.di2,
      di3: modbus.di3,
      di4: modbus.di4,
      di5: modbus.di5,
      di6: modbus.di6,
    });

    // No state change → Don't emit or save
    if (!saved) {
      console.log("⏩ No state change. Record not saved.");
      console.log("======================================\n");
      return;
    }

    // Broadcast only when a new record is saved
    const socketIO = getIO();
    socketIO.emit("device-data", saved);

    console.log("📡 Socket Event Sent: device-data");

    console.log("✅ Data Saved Successfully");
    console.log("Database   :", saved.db.name);
    console.log("Collection :", saved.collection.name);
    console.log("DocumentID :", saved._id);

    console.log("======================================\n");

  } catch (err) {
    console.error("❌ Save Error:", err);
  }
});