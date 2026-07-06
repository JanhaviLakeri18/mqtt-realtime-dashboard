import { useEffect, useState } from "react";
import { getHistory } from "./services/api";
import socket from "./services/socket";
import GanttChart from "./components/GanttChart";

function App() {
  const [history, setHistory] = useState([]);

  // Load initial history
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const data = await getHistory();
        setHistory(data.reverse());
      } catch (error) {
        console.error(error);
      }
    };

    loadHistory();
  }, []);

  // Listen for Socket.IO updates
  useEffect(() => {
    socket.on("device-data", (device) => {
      console.log("📡 Socket Received:", device);

      setHistory((prev) => {
        if (prev.length > 0 && prev[prev.length - 1]._id === device._id) {
          return prev;
        }

        return [...prev, device].slice(-20);
      });
    });

    return () => {
      socket.off("device-data");
    };
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>MQTT Dashboard</h1>

      <h2>Total Records: {history.length}</h2>

      <div
        style={{
          background: "#1e1e1e",
          padding: "20px",
          borderRadius: "10px",
          marginTop: "20px",
        }}
      >
        <h3 style={{ color: "white", marginBottom: "15px" }}>
          DI1 Status Timeline
        </h3>

        <GanttChart history={history} />
      </div>
    </div>
  );
}

export default App;