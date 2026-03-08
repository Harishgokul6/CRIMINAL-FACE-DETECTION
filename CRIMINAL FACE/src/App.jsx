// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

// Import all pages
import Dashboard from "./pages/Dashboard";
import UploadImage from "./pages/UploadImage";
import LiveCamera from "./pages/LiveCamera";
import Reports from "./pages/Reports";
import CriminalDB from "./pages/CriminalDB";
import Navbar from "./pages/Navbar";

function App() {
  return (
    <Router>
      {/* Navbar always visible */}
      <Navbar />

      {/* Main content container */}
      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/upload" element={<UploadImage />} />
          <Route path="/camera" element={<LiveCamera />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/criminal-db" element={<CriminalDB />} />

          {/* Catch-all route → redirect to Dashboard */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
