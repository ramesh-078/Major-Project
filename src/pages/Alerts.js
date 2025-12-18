import React from "react";
import { Link } from "react-router-dom";

function Alerts() {
  const alerts = [
    { type: "Overcrowding", zone: "VIP", time: "10:45 AM" },
    { type: "Duplicate QR Scan", zone: "Zone B", time: "11:10 AM" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Alerts</h2>

      <ul>
        {alerts.map((alert, index) => (
          <li key={index}>
            {alert.type} in {alert.zone} at {alert.time}
          </li>
        ))}
      </ul>

      <br />
      <Link to="/dashboard">Back to Dashboard</Link>
    </div>
  );
}

export default Alerts;
