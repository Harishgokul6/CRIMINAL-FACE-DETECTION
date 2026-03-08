// src/pages/Reports.jsx
import React, { useState } from "react";
import "./Reports.css";

function Reports() {
  const [reports, setReports] = useState([]);

  const fetchReports = async () => {
    const res = await fetch("/api/reports");
    const data = await res.json();
    setReports(data);
  };

  return (
    <div className="reports-container">
      <h2>Reports</h2>
      <p>View detection reports and analysis here.</p>
      <button onClick={fetchReports}>Load Reports</button>
      <table className="reports-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((r, i) => (
            <tr key={i}>
              <td>{r.id}</td>
              <td>{r.title}</td>
              <td>{r.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Reports;
