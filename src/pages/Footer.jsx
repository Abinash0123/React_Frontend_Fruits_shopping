import React from 'react';
import './Footer.css'; 

function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-section about">
          <h3>Fruit_kha</h3>
          <p>Explore deals. Experience ease. Shop smarter with Shop_Ease.</p>
        </div>
        <div className="footer-section links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#products">Products</a></li>
          </ul>
        </div>
        <div className="footer-section contact">
          <h4>Contact Us</h4>
          <p>Email: support@shopease.com</p>
          <p>Phone: +91-98765-43210</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Shop_Ease. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
