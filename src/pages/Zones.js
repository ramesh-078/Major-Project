import React from "react";
import { Link } from "react-router-dom";

function Zones() {
  const zones = [
    { name: "Zone A", capacity: 500, current: 420 },
    { name: "Zone B", capacity: 300, current: 280 },
    { name: "VIP", capacity: 100, current: 95 },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Zone Details</h2>

      <table border="1" cellPadding="10">
        <tr>
          <th>Zone</th>
          <th>Capacity</th>
          <th>Current</th>
          <th>Status</th>
        </tr>

        {zones.map((zone, index) => {
          const percent = (zone.current / zone.capacity) * 100;
          let status = "SAFE";
          if (percent > 90) status = "OVERLOADED";
          else if (percent > 70) status = "WARNING";

          return (
            <tr key={index}>
              <td>{zone.name}</td>
              <td>{zone.capacity}</td>
              <td>{zone.current}</td>
              <td>{status}</td>
            </tr>
          );
        })}
      </table>

      <br />
      <Link to="/dashboard">Back to Dashboard</Link>
    </div>
  );
}

export default Zones;
