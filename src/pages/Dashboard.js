import React from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  const zones = [
    { name: "Zone A", current: 420, capacity: 500 },
    { name: "Zone B", current: 280, capacity: 300 },
    { name: "VIP", current: 95, capacity: 100 },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Dashboard</h2>

      <p>Total Audience: 795</p>
      <p>Tickets Sold: 900</p>

      <h3>Zone Status</h3>
      <ul>
        {zones.map((zone, index) => (
          <li key={index}>
            {zone.name} : {zone.current}/{zone.capacity}
          </li>
        ))}
      </ul>

      <br />
      <Link to="/zones">View Zones</Link> |{" "}
      <Link to="/alerts">View Alerts</Link>
    </div>
  );
}

export default Dashboard;
