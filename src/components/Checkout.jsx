import React, { useState } from "react";
import "./Checkout.css";
import { useLocation, useNavigate } from "react-router-dom";

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ Get cart from navigation
  const cart = location.state?.cart || [];

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    card: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Calculations
  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );
  const shipping = cart.length > 0 ? 45 : 0;
  const total = subtotal + shipping;

  // ✅ PLACE ORDER
  const handleOrder = () => {
    if (!formData.name || !formData.address) {
      alert("Please fill all details");
      return;
    }

    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    const newOrder = {
      id: Date.now(),
      items: cart, // ✅ contains item names
      total,
      customer: formData,
      date: new Date().toLocaleString(),
      status: "Pending",
    };

    // ✅ Save orders
    const existingOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    localStorage.setItem(
      "orders",
      JSON.stringify([...existingOrders, newOrder])
    );

    alert("✅ Order placed successfully!");

    // ✅ Clear cart (important)
    localStorage.removeItem("cart");

    // ✅ Go to Admin Orders page
    navigate("/shop");
  };

  return (
    <>
     

      {/* HERO */}
      <div className="checkout-hero">
        <p>FRESH AND ORGANIC</p>
        <h1>Check Out Product</h1>
      </div>

      <div className="checkout-container">

        {/* LEFT */}
        <div className="checkout-left">

          <div className="checkout-box">
            <h3>Billing Address</h3>

            <input name="name" placeholder="Full Name" onChange={handleChange} />
            <input name="address" placeholder="Address" onChange={handleChange} />
            <input name="city" placeholder="City" onChange={handleChange} />
            <input name="state" placeholder="State" onChange={handleChange} />
            <input name="zip" placeholder="Zip Code" onChange={handleChange} />
          </div>

          <div className="checkout-box">
            <h3>Card Details</h3>
            <input name="card" placeholder="Card Number" onChange={handleChange} />
          </div>

        </div>

        {/* RIGHT */}
        <div className="checkout-right">
          <h3>Your Order Details</h3>

          {/* ✅ SHOW ALL CART ITEMS */}
          {cart.length > 0 ? (
            cart.map((item) => (
              <div className="order-row" key={item.id}>
                <span>
                  {item.name} (x{item.qty})
                </span>
                <span>₹{item.price * item.qty}</span>
              </div>
            ))
          ) : (
            <p>No items in cart</p>
          )}

          <hr />

          <div className="order-row">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>

          <div className="order-row">
            <span>Shipping</span>
            <span>₹{shipping}</span>
          </div>

          <div className="order-row total">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          <button className="place-order-btn" onClick={handleOrder}>
            Place Order
          </button>
        </div>

      </div>
    </>
  );
};

export default Checkout;