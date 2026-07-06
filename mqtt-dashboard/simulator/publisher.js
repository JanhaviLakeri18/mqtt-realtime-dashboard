require("dotenv").config();

const mqtt = require("mqtt");

// Connect to MQTT Broker
const client = mqtt.connect(process.env.MQTT_URL);

const topic = process.env.MQTT_TOPIC;

// Initial State
let di1 = 0;

client.on("connect", () => {
  console.log("✅ Simulator Connected");
  console.log("📡 Publishing to:", topic);

  setInterval(() => {
    // Toggle DI1
    di1 = di1 === 0 ? 1 : 0;

    const payload = {
      data: {
        mac: "SIMULATOR001",

        io: {
          di1,
          di2: 0,
          di3: 0,
          di4: 0,
          di5: 0,
          di6: 0,
        },

        modbus: [
          {
            di1,
            di2: 0,
            di3: 0,
            di4: 0,
            di5: 0,
            di6: 0,
          },
        ],
      },
    };

    client.publish(topic, JSON.stringify(payload));

    console.log("--------------------------------");
    console.log("📤 Published MQTT Message");
    console.log("DI1 =", di1);
  }, 5000);
});

client.on("error", (err) => {
  console.log("❌ MQTT Error:", err.message);
});