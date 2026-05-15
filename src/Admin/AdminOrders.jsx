import React, { useEffect, useState } from "react";
import AdminNavbar from "./AdminNavbar";
import "./AdminOrders.css";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  // ✅ Load Orders
  useEffect(() => {
    const storedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(storedOrders);
  }, []);

  // ✅ Delete Single Order
  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure to delete this order?");
    if (!confirmDelete) return;

    const updatedOrders = orders.filter((order) => order.id !== id);
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
  };

  // ✅ Clear All Orders
  const clearAllOrders = () => {
    const confirmClear = window.confirm("Delete ALL orders?");
    if (!confirmClear) return;

    localStorage.removeItem("orders");
    setOrders([]);
  };

  // ✅ Update Order Status
  const updateStatus = (id, status) => {
    const updatedOrders = orders.map((order) =>
      order.id === id ? { ...order, status } : order
    );

    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
  };

  return (
    <>
      <AdminNavbar />

      <div className="orders-page">

        {/* HEADER */}
        <div className="orders-header">
          <h2>Orders Management</h2>
          {orders.length > 0 && (
            <button className="clear-btn" onClick={clearAllOrders}>
              Clear All
            </button>
          )}
        </div>

        {/* ORDERS LIST */}
        {orders.length > 0 ? (
          orders.map((order) => (
            <div className="order-card" key={order.id}>

              {/* TOP INFO */}
              <div className="order-top">
                <div>
                  <p><b>Customer:</b> {order.customer.name}</p>
                  <p><b>Date:</b> {order.date}</p>
                </div>

                <div>
                  <p><b>Total:</b></p>
                  <h3>₹{order.total}</h3>
                </div>
              </div>

              {/* ITEMS */}
              <div className="items-section">
                <b>Items:</b>
                {order.items.map((item) => (
                  <p key={item.id}>
                    {item.name} (x{item.qty})
                  </p>
                ))}
              </div>

              {/* ACTIONS */}
              <div className="order-actions">

                {/* STATUS */}
                <span
                  className={`order-status ${
                    order.status === "Delivered"
                      ? "status-success"
                      : "status-pending"
                  }`}
                >
                  {order.status || "Pending"}
                </span>

                {/* STATUS CHANGE */}
                <select
                  value={order.status || "Pending"}
                  onChange={(e) =>
                    updateStatus(order.id, e.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Delivered">Delivered</option>
                </select>

                {/* DELETE */}
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(order.id)}
                >
                  Delete
                </button>
              </div>

            </div>
          ))
        ) : (
          <p className="empty-text">No orders yet 🛒</p>
        )}
      </div>
    </>
  );
};

export default AdminOrders;