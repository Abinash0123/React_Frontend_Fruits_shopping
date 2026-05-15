import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";

import Signup from "./Forms/Register";
import LoginForm from "./Forms/Login";
import About from "./pages/About";

import Contact from "./pages/Contact";

// Components
import Cart from "./components/Cart";  
import Shop from "./components/Shop";

// Context
import { CartProvider } from "./components/CartContext"; 
import AdminNavbar from "./Admin/AdminNavbar";
import AdminDashboard from "./Admin/AdminDashboard";
import Users from "./Admin/Users";
import AddProduct from "./Admin/AddProduct";
import Checkout from "./components/Checkout";
import AdminOrders from "./Admin/AdminOrders";
import Navbar from "./pages/Navbar";

function App() {
  return (
    <CartProvider>  
      <Router>

      <Navbar></Navbar>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reg" element={<Signup />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/shop" element={<Shop />} />
           <Route path="/checkout" element={<Checkout></Checkout>} />

{/* 
          Admin */}
           <Route path="/adminnavbar" element={<AdminNavbar></AdminNavbar>} />
           <Route path="/admindashboard" element={<AdminDashboard></AdminDashboard>} />
           <Route path="/users" element={<Users></Users>} />
           <Route path="/addproduct" element={<AddProduct></AddProduct>} />
            <Route path="/adminorders" element={<AdminOrders></AdminOrders>} />
           


        </Routes>

      

      </Router>
    </CartProvider>
  );
}

export default App;