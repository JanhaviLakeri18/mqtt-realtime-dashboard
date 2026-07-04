import axios from "axios";

// Backend Base URL
const API = axios.create({
  baseURL: "http://localhost:5000/api/device",
});

// Get latest 100 MQTT records
export const getHistory = async () => {
  const response = await API.get("/history");
  return response.data;
};

// Get latest MQTT record
export const getLatest = async () => {
  const response = await API.get("/latest");
  return response.data;
};