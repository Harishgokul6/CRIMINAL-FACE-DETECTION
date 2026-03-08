// src/pages/Dashboard.jsx
import React from "react";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div className="cards">
        <div className="card">👤 Total Criminals: 120</div>
        <div className="card">📊 Reports Generated: 45</div>
        <div className="card">📷 Live Cameras Active: 3</div>
      </div>
    </div>
  );
}

export default Dashboard;
