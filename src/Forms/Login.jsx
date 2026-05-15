import React, { useState, useEffect } from 'react';
import './Login.css';
import Preloader from '../Loader/Preloader';
import { useNavigate } from 'react-router-dom';


const LoginForm = () => {
  const navigate = useNavigate(); 

  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
    role: '',
  });

  const [loading, setLoading] = useState(true);

  // ✅ Preloader
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Preloader />;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Role check
    if (!credentials.role) {
      alert('Please select login type');
      return;
    }

    // ✅ Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // ✅ Strict validation (email + password + role)
    const validUser = users.find(
      (user) =>
        user.email === credentials.email &&
        user.password === credentials.password &&
        user.role === credentials.role
    );

    if (!validUser) {
      alert('❌ Invalid email, password, or role');
      return;
    }

    // ✅ Save logged-in user
    localStorage.setItem('loggedInUser', JSON.stringify(validUser));

    alert(`✅ Login successful as ${credentials.role}!`);

    // ✅ Role-based navigation
    if (credentials.role === 'customer') {
      navigate('/');  
    } else if (credentials.role === 'employee') {
      navigate('/admindashboard');  
    }
  };

  return (
   <>

   
    <div className="login-wrapper">
      <div className="login-box">
        <h1 className="login-logo">Fruitkha</h1>
        <p className="login-tagline">Welcome back! Please log in.</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={credentials.email}
            onChange={handleChange}
            required
          />

          {/* ✅ Role Dropdown */}
          <select
            name="role"
            value={credentials.role}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Select Login Type</option>
            <option value="customer">Customer Login</option>
            <option value="employee">Admin / Employee Login</option>
          </select>

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={credentials.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
      </div>
    </div>
   
   
   
   
   </>
  );
};

export default LoginForm;