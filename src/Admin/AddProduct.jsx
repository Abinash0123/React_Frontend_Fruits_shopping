import React, { useState, useEffect } from "react";
import AdminNavbar from "./AdminNavbar";
import "./AddProduct.css";
import { FaBoxOpen } from "react-icons/fa";

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
  });

  const [products, setProducts] = useState([]);

  // ✅ Load products
  useEffect(() => {
    const storedProducts =
      JSON.parse(localStorage.getItem("products")) || [];
    setProducts(storedProducts);
  }, []);

  // ✅ Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ✅ Add Product
  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      ...product,
      id: Date.now(),
    };

    const updatedProducts = [...products, newProduct];

    localStorage.setItem("products", JSON.stringify(updatedProducts));
    setProducts(updatedProducts);

    alert("✅ Product added successfully!");

    setProduct({
      name: "",
      price: "",
      category: "",
      image: "",
    });
  };

  // ✅ Delete Product
  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Delete this product?");
    if (!confirmDelete) return;

    const updatedProducts = products.filter((p) => p.id !== id);

    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
  };

  return (
    <>
      <AdminNavbar />

      <div className="add-product-page">

        {/* FORM */}
        <div className="form-section">
          <h2 className="section-title">
            <FaBoxOpen className="title-icon" />
            Add Product
          </h2>

          <form className="add-product-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={product.name}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={product.price}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="category"
              placeholder="Category"
              value={product.category}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="image"
              placeholder="Image URL"
              value={product.image}
              onChange={handleChange}
              required
            />

            <button type="submit">Add Product</button>
          </form>
        </div>

        {/* PRODUCT LIST */}
        <div className="product-list">
          <h2 className="section-title">
            <FaBoxOpen className="title-icon" />
            All Products
          </h2>

          <div className="product-grid">
            {products.length > 0 ? (
              products.map((item) => (
                <div className="product-card" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </div>
              ))
            ) : (
              <p className="empty-text">No products found</p>
            )}
          </div>
        </div>

      </div>
    </>
  );
};

export default AddProduct;