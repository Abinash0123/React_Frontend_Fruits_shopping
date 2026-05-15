
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiLogIn, FiUser, FiSearch, FiMenu, FiX } from "react-icons/fi";
import SignupIcon from "../assets/img/register.png";
import Logo from "../assets/img/logo.png";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="navbar">

      {/* Logo */}
      <Link to="/" className="logo">
        <img src={Logo} alt="Fruitkha Logo" className="logo-img" />
      </Link>

      {/* Hamburger */}
      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FiX /> : <FiMenu />}
      </div>

      {/* Nav Links */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>

        <li className="dropdown">
          <Link to="#">Pages</Link>
          <ul className="dropdown-menu">
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/checkout">Check out</Link></li>
            {/* <li><Link to="/faq">FAQ</Link></li> */}
          </ul>
        </li>

        <li><Link to="/contact">Contact</Link></li>

        <li className="dropdown">
          <Link to="#">Shop</Link>
          <ul className="dropdown-menu">
            <li><Link to="/shop">Products</Link></li>
            {/* <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/checkout">Checkout</Link></li> */}
          </ul>
        </li>

      </ul>

      {/* Search */}
      <div className="search-bar">
        <input type="text" placeholder="Search..." />
        <button><FiSearch /></button>
      </div>

      {/* Buttons */}
      <div className="nav-buttons">
        <Link to="/login" className="signin"><FiLogIn /></Link>
        <Link to="/reg" className="signup-image-button">
          <img src={SignupIcon} alt="Sign Up" className="signup-img" />
        </Link>
        {/* <Link to="/profile" className="profile-icon"><FiUser /></Link> */}
      </div>

    </div>
  );
}

export default Navbar;