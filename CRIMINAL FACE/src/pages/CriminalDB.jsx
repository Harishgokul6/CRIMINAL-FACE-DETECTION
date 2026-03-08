// src/pages/CriminalDB.jsx
import React, { useState } from "react";
import "./CriminalDB.css";

function CriminalDB() {
  const [criminals, setCriminals] = useState([]);

  const fetchCriminals = async () => {
    const res = await fetch("/api/criminals");
    const data = await res.json();
    setCriminals(data);
  };

  return (
    <div className="criminaldb-container">
      <h2>Criminal Database</h2>
      <p>Browse and manage the criminal dataset.</p>
      <button onClick={fetchCriminals}>Load Criminals</button>
      <div className="criminal-cards">
        {criminals.map((c, i) => (
          <div key={i} className="criminal-card">
            <img src={c.photo} alt={c.name} />
            <h3>{c.name}</h3>
            <p>ID: {c.id}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CriminalDB;
