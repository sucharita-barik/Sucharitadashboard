import React from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>MENU</h3>
      <ul>
        <li><Link to="/">HOME</Link></li>
        <li><Link to="/dashboard">DASHBOARD</Link></li>
        <li><Link to="/contact">CONTACT</Link></li>
        <li><Link to="/about">ABOUT</Link></li>
        <li><Link to="/settings">SETTINGS</Link></li>
        
      </ul>
    </aside>
  );
}
