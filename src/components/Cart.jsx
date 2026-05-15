import React, { useContext, useState, useEffect } from "react";
import "./Cart.css";
import { CartContext } from "./CartContext";
import Preloader from "../Loader/Preloader";

import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, setCart } = useContext(CartContext);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ✅ Preloader
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Preloader />;

  // ✅ Ensure qty exists
  const safeCart = cart.map((item) => ({
    ...item,
    qty: item.qty || 1,
  }));

  // ✅ Update Quantity
  const updateQty = (id, value) => {
    if (value < 1) return;

    const updated = safeCart.map((item) =>
      item.id === id ? { ...item, qty: value } : item
    );

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  // ✅ Remove Item
  const removeItem = (id) => {
    const updated = safeCart.filter((item) => item.id !== id);

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  // ✅ Calculations
  const subtotal = safeCart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );
  const shipping = safeCart.length > 0 ? 45 : 0;
  const total = subtotal + shipping;

  return (
   <>



    <div>

      {/* HERO */}
      <div className="cart-hero">
        <p>FRESH AND ORGANIC</p>
        <h1>Your Cart</h1>
      </div>

      <div className="cart-page">
        <div className="cart-container">

          {/* LEFT TABLE */}
          <div className="cart-table">
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Product Image</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                </tr>
              </thead>

              <tbody>
                {safeCart.length > 0 ? (
                  safeCart.map((item) => (
                    <tr key={item.id}>
                      <td onClick={() => removeItem(item.id)}>✖</td>

                      <td>
                        <img src={item.img} alt={item.name} width="60" />
                      </td>

                      <td>{item.name}</td>

                      <td>₹{item.price}</td>

                      <td>
                        <input
                          type="number"
                          value={item.qty}
                          min="1"
                          onChange={(e) =>
                            updateQty(item.id, Number(e.target.value))
                          }
                        />
                      </td>

                      <td>₹{item.price * item.qty}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" style={{ textAlign: "center" }}>
                      Cart is empty 🛒
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* RIGHT SUMMARY */}
          <div className="cart-summary">
            <table>
              <tbody>
                <tr>
                  <td>Subtotal:</td>
                  <td>₹{subtotal}</td>
                </tr>
                <tr>
                  <td>Shipping:</td>
                  <td>₹{shipping}</td>
                </tr>
                <tr>
                  <td><b>Total:</b></td>
                  <td><b>₹{total}</b></td>
                </tr>
              </tbody>
            </table>

            <div className="cart-buttons">
              <button
                className="checkout-btn"
                onClick={() =>
                  navigate("/checkout", {
                    state: { cart: safeCart }, // ✅ PASS DATA
                  })
                }
                disabled={safeCart.length === 0}
              >
                Check Out
              </button>
            </div>
          </div>

        </div>
      </div>

    </div>
   
   
   
   </>
  );
};

export default Cart;