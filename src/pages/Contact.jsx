import React, { useState, useEffect } from "react";
import "./Contact.css";

import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaEnvelope
} from "react-icons/fa";
import Preloader from "../Loader/Preloader";


const Contact = () => {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // ✅ Use reusable Preloader
  if (loading) return <Preloader />;

  return (
<>



    <div className="contact-wrapper">

      {/* Header */}
      <div className="contact-header">
        <h1>Get in Touch</h1>
        <p>We’d love to hear from you. Reach out anytime!</p>
      </div>

      {/* Contact Cards */}
      <div className="contact-grid">

        <div className="contact-box">
          <FaPhoneAlt className="contact-icon" />
          <h3>Call Us</h3>
          <p>+91 98765 43210</p>
          <p>+91 91234 56789</p>
        </div>

        <div className="contact-box">
          <FaMapMarkerAlt className="contact-icon" />
          <h3>Location</h3>
          <p>Kattur, Tamil Nadu</p>
          <p>India - 620019</p>
        </div>

        <div className="contact-box">
          <FaClock className="contact-icon" />
          <h3>Working Hours</h3>
          <p>Mon - Fri: 9 AM - 6 PM</p>
          <p>Sunday: Closed</p>
        </div>

        <div className="contact-box">
          <FaEnvelope className="contact-icon" />
          <h3>Email</h3>
          <p>support@fruitease.com</p>
          <p>info@fruitease.com</p>
        </div>

      </div>

    </div>


</>
  );
};

export default Contact;