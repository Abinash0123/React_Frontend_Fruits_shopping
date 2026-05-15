import React, { useState, useEffect } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import "./Home.css";
import Contact from "./Contact";

import About from "./About";
import Footer from "../pages/Footer";
import Preloader from "../Loader/Preloader";

// Images
import fruits1 from "../assets/img/fruits1.jpg";
import fruits2 from "../assets/img/fruits2.jpg";
import fruits3 from "../assets/img/fruits3.jpg";
import fruits4 from "../assets/img/fruits6.jpg";
import fruits5 from "../assets/img/fruits4.jpg";
import product1 from "../assets/img/hero-bg-2.jpg";
import product2 from "../assets/img/greengrapes.jpg";
import product3 from "../assets/img/orange.jpg";

function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // ✅ Use Preloader Component
  if (loading) {
    return <Preloader />;
  }

  return (
    <>

      
      <div className="home">

        {/* HERO */}
        <div className="banner-carousel">
          <Carousel autoPlay infiniteLoop showThumbs={false} showStatus={false}>
            <div><img src={fruits1} alt="" /></div>
            <div><img src={fruits2} alt="" /></div>
            <div><img src={fruits3} alt="" /></div>
            <div><img src={fruits4} alt="" /></div>
            <div><img src={fruits5} alt="" /></div>
          </Carousel>

          <div className="banner-text">
            <h1>Welcome to <span>Fruit_kha</span></h1>
            <p>Explore fresh and organic fruits everyday</p>
          </div>
        </div>

        {/* PRODUCTS */}
        <section className="featured">
          <h2>Our Products</h2>

          <div className="products">
            <div className="product-card">
              <img src={product1} alt="" />
              <h3>Strawberries</h3>
            </div>

            <div className="product-card">
              <img src={product2} alt="" />
              <h3>Grapes</h3>
            </div>

            <div className="product-card">
              <img src={product3} alt="" />
              <h3>Orange</h3>
            </div>
          </div>
        </section>

      </div>

      <About />
      <Contact />
      <Footer />
    </>
  );
}

export default Home;