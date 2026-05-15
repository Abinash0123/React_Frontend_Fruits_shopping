import React, { useState, useEffect } from 'react';
import './Register.css';
import Preloader from '../Loader/Preloader';


const Signup = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    mobile: '',
    password: '',
    role: '',
  });

  const [loading, setLoading] = useState(true);

  // ✅ Preloader effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // ✅ Show loader first
  if (loading) return <Preloader />;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Check role selected
    if (!formData.role) {
      alert('Please select login type');
      return;
    }

    // ✅ Get existing users
    const existingUsers = JSON.parse(localStorage.getItem('users')) || [];

    // ✅ Check duplicate email
    const userExists = existingUsers.find(
      (user) => user.email === formData.email
    );

    if (userExists) {
      alert('User already exists with this email');
      return;
    }

    // ✅ Add new user
    const updatedUsers = [...existingUsers, formData];

    // ✅ Save to localStorage
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    console.log('Saved Users:', updatedUsers);

    alert(`Signup successful as ${formData.role}!`);

    // ✅ Clear form
    setFormData({
      username: '',
      email: '',
      mobile: '',
      password: '',
      role: '',
    });
  };

  return (
   <>
  
    <div className="signup-wrapper">
      <div className="signup-box">
        <h1 className="logo">Fruit_kha</h1>
        <p className="tagline">Sign up to see the best deals and offers</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="mobile"
            placeholder="Mobile Number"
            pattern="[0-9]{10}"
            title="Enter 10-digit mobile number"
            value={formData.mobile}
            onChange={handleChange}
            required
          />

          {/* ✅ Dropdown */}
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Select Login Type
            </option>
            <option value="customer">Customer Login</option>
            <option value="employee">Employee Login</option>
          </select>

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="signup-btn">
            Sign Up
          </button>
        </form>
      </div>
    </div>
   
   
   
   
   </>
  );
};

export default Signup;