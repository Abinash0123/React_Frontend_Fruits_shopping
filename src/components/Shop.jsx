import React, { useState, useContext, useEffect } from "react";
import { CartContext } from "./CartContext";
import "./Shop.css";
import { FaSearch } from "react-icons/fa";
import Preloader from "../Loader/Preloader";
import { useNavigate } from "react-router-dom";

// Images (your existing)
import strawberry from "../assets/img/products/product-img-1.jpg";
import berry from "../assets/img/products/product-img-2.jpg";
import lemon from "../assets/img/products/product-img-3.jpg";
import apple from "../assets/img/apple.jpg";
import orange from "../assets/img/orange.jpg";
import grapes from "../assets/img/greengrapes.jpg";
import mango from "../assets/img/mango.jpg";
import pomegranates from "../assets/img/pomegranates.jpg";
import guava from "../assets/img/guava.jpg";
import avacoda from "../assets/img/avocado.jpg";
import banana from "../assets/img/banana.jpg";
import dragfruit from "../assets/img/dragonfruit.jpg";
import cherry from "../assets/img/cherry.jpg";
import papaya from "../assets/img/papaya.jpg";
import lyche from "../assets/img/lytche.jpg";
import pineapple from "../assets/img/pineapple.jpg";


/* ✅ Static products */
const fruitsData = [
  { id: 1, name: "Strawberry", price: 120, img: strawberry },
  { id: 2, name: "Blueberry", price: 150, img: berry },
  { id: 3, name: "Lemon", price: 60, img: lemon },
  { id: 4, name: "Apple", price: 180, img: apple },
  { id: 5, name: "Orange", price: 90, img: orange },
  { id: 6, name: "Grapes", price: 110, img: grapes },
  { id: 7, name: "Mango", price: 140, img: mango },
  { id: 8, name: "Pomegranates", price: 80, img: pomegranates },
  { id: 9, name: "Guava", price: 80, img: guava },
  { id: 10, name: "Avocado", price: 80, img: avacoda },
  { id: 11, name: "Banana", price: 70, img: banana },
  { id: 12, name: "Dragon Fruit", price: 120, img: dragfruit },
  { id: 13, name: "Pineapple", price: 80, img: pineapple },
  { id: 14, name: "Cherry", price: 80, img: cherry },
  { id: 15, name: "Papaya", price: 70, img: papaya },
  { id: 16, name: "Lychee", price: 120, img: lyche },
];

const Shop = () => {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [allProducts, setAllProducts] = useState([]); // ✅ NEW

  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    // Preloader
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    // ✅ Get products from localStorage
    const storedProducts =
      JSON.parse(localStorage.getItem("products")) || [];

    // ✅ Convert them to match format
    const formattedProducts = storedProducts.map((item, index) => ({
      id: fruitsData.length + index + 1,
      name: item.name,
      price: item.price,
      img: item.image, // image URL
    }));

    // ✅ Merge static + dynamic
    setAllProducts([...fruitsData, ...formattedProducts]);

    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Preloader />;

  // ✅ Filter
  const filteredFruits = allProducts.filter((fruit) =>
    fruit.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
   <>

   

    <div className="shop-page">

      {/* HERO */}
      <div className="shop-hero">
        <p>FRESH AND ORGANIC</p>
        <h1>Shop</h1>
      </div>

      {/* SEARCH */}
      <div className="search-container">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search fruits..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* PRODUCTS */}
      <div className="product-section">
        <h2>Fresh Fruits</h2>

        <div className="products">
          {filteredFruits.length > 0 ? (
            filteredFruits.map((fruit) => (
              <div className="product-card" key={fruit.id}>
                <img src={fruit.img} alt={fruit.name} />
                <h3>{fruit.name}</h3>
                <p className="price">₹{fruit.price}/kg</p>

                <button
                  onClick={() => {
                    addToCart(fruit);
                    navigate("/cart");
                  }}
                >
                  Add to Cart
                </button>
              </div>
            ))
          ) : (
            <p className="no-result">No fruits found 🍉</p>
          )}
        </div>
      </div>
    </div>
   
   
   
   </>
  );
};

export default Shop;