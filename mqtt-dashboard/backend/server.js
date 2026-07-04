require("dotenv").config();

const express = require("express");
const cors = require("cors");
const http = require("http");

const connectDB = require("./config/db");
const deviceRoutes = require("./routes/deviceRoutes");
const { initSocket } = require("./socket");

const app = express();

// Create HTTP Server
const server = http.createServer(app);

// Initialize Socket.IO
initSocket(server);

// Connect MongoDB
connectDB();

// Start MQTT Subscriber
require("./mqtt/subscriber");

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("Backend Running...");
});

app.use("/api/device", deviceRoutes);

// Start Server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server Started on Port ${PORT}`);
});