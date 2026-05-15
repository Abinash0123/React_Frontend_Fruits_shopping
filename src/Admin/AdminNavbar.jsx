import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiLogOut, FiMenu, FiX } from "react-icons/fi";
import Logo from "../assets/img/logo.png";
import "./AdminNavbar.css";

function AdminNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="admin-navbar">

      {/* Logo */}
      {/* <Link to="/admin" className="admin-logo">
        <img src={Logo} alt="Admin Logo" className="admin-logo-img" />
      </Link> */}

      {/* Hamburger */}
      <div className="admin-menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FiX /> : <FiMenu />}
      </div>

      {/* Nav Links */}
      <ul className={`admin-nav-links ${menuOpen ? "active" : ""}`}>

        <li><Link to="/admindashboard">Dashboard</Link></li>
        <li><Link to="/addproduct">Products</Link></li>
        <li><Link to="/adminorders">Orders</Link></li>
        <li><Link to="/users">Users</Link></li>

      </ul>

      {/* Logout Button */}
      <div className="admin-nav-buttons">
        <button
          className="admin-logout-btn"
          onClick={() => {
            localStorage.removeItem("loggedInUser");
            window.location.href = "/login";
          }}
        >
          <FiLogOut /> Logout
        </button>
      </div>

    </div>
  );
}

export default AdminNavbar;