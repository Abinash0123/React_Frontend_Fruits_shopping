import React, { useEffect, useState } from "react";
import AdminNavbar from "./AdminNavbar";
import "./AdminDashboard.css";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);

    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    setAdmin(loggedUser);
  }, []);

  // ✅ Data for graph
  const chartData = {
    labels: ["Total Users", "Customers", "Employees"],
    datasets: [
      {
        label: "User Statistics",
        data: [
          users.length,
          users.filter((u) => u.role === "customer").length,
          users.filter((u) => u.role === "employee").length,
        ],
        backgroundColor: ["#ff6600", "#4CAF50", "#2196F3"],
      },
    ],
  };

  return (
    <>
      <AdminNavbar />

      <div className="admin-dashboard">

        {/* Welcome */}
        <div className="admin-header">
          <h2>Welcome, {admin?.username || "Admin"} 👋</h2>
          <p>Here’s what’s happening in your store today</p>
        </div>

        {/* ✅ 4 Cards */}
        <div className="admin-cards">

          <div className="admin-card">
            <h3>Total Users</h3>
            <p>{users.length}</p>
          </div>

          <div className="admin-card">
            <h3>Customers</h3>
            <p>{users.filter(u => u.role === "customer").length}</p>
          </div>

          <div className="admin-card">
            <h3>Employees</h3>
            <p>{users.filter(u => u.role === "employee").length}</p>
          </div>

          <div className="admin-card">
            <h3>Orders</h3>
            <p>0</p>
          </div>

        </div>

        {/* ✅ Graph Section */}
        <div className="admin-chart-section">
          <h3>User Analytics</h3>
          <Bar data={chartData} />
        </div>

      </div>
    </>
  );
};

export default AdminDashboard;