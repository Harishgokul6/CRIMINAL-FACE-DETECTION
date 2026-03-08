// src/pages/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">Criminal Face Recognition</h1>
      <ul className="nav-links">
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/upload">Upload Image</Link></li>
        <li><Link to="/camera">Live Camera</Link></li>
        <li><Link to="/reports">Reports</Link></li>
        <li><Link to="/criminal-db">Criminal DB</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
