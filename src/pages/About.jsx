import React, { useState, useEffect } from "react";
import "./About.css";
import {
  FaShippingFast,
  FaBoxOpen,
  FaUndoAlt,
  FaHeadset
} from "react-icons/fa";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Preloader from "../Loader/Preloader";


import heros from "../assets/img/hero-bg-2.jpg";
import heross from "../assets/img/hero-bg-3.jpg";
import product1 from "../assets/img/products/product-img-1.jpg";
import product2 from "../assets/img/products/product-img-2.jpg";

const About = () => {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // ✅ USE REUSABLE PRELOADER
  if (loading) return <Preloader />;

  return (
    <>

  
      <div className="about">

        {/* HERO */}
        <section className="about-hero">
          <p>We sale fresh fruits</p>
          <h1>About Us</h1>
        </section>

        {/* STORY */}
        <section className="about-section">
          <div className="about-text">
            <h2>Our Fresh Story</h2>
            <p>
              Fruit_kha began with a simple mission — to deliver fresh,
              high-quality fruits directly from farms to your home.
            </p>
            <p>
              From juicy seasonal fruits to everyday essentials, we make
              healthy living simple and affordable.
            </p>
          </div>

          <div className="about-carousel">
            <Carousel autoPlay infiniteLoop showThumbs={false} showStatus={false}>
              <div><img src={heros} alt="" /></div>
              <div><img src={heross} alt="" /></div>
              <div><img src={product1} alt="" /></div>
              <div><img src={product2} alt="" /></div>
            </Carousel>
          </div>
        </section>

        {/* FEATURES */}
        <section className="features">

          <div className="feature-card">
            <FaShippingFast className="feature-icon" />
            <h3>Fast Delivery</h3>
            <p>Quick and safe delivery to your doorstep.</p>
          </div>

          <div className="feature-card">
            <FaBoxOpen className="feature-icon" />
            <h3>Premium Packaging</h3>
            <p>Fresh fruits packed with care.</p>
          </div>

          <div className="feature-card">
            <FaUndoAlt className="feature-icon" />
            <h3>Easy Returns</h3>
            <p>Simple return and refund process.</p>
          </div>

          <div className="feature-card">
            <FaHeadset className="feature-icon" />
            <h3>24/7 Support</h3>
            <p>We are always here to help you.</p>
          </div>

        </section>

        {/* STATS */}
        <section className="stats">
          <div className="stat-box">
            <h2>10K+</h2>
            <p>Customers</p>
          </div>
          <div className="stat-box">
            <h2>500+</h2>
            <p>Products</p>
          </div>
          <div className="stat-box">
            <h2>24/7</h2>
            <p>Support</p>
          </div>
        </section>

      </div>

      {/* BANNER */}
      <div className="banner-slide">
        <img src={heros} alt="" />
        <div className="banner-content">
          <p className="sale-tag">Mega Sale</p>
          <h2>Fresh Deals</h2>
          <h1>Up to 50% OFF</h1>
          <button className="shop-btn">Shop Now</button>
        </div>
      </div>
    </>
  );
};

export default About;