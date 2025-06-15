// src/pages/Login.jsx
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Auth.css";

const Login = ({ setIsAuthenticated, setUser }) => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post("http://localhost:5000/api/auth/login", formData);
    setMessage("Login successful");

    // ✅ Save email to localStorage
    localStorage.setItem("userId", res.data.user.id);
    localStorage.setItem("userEmail", res.data.user.email);

    if (setIsAuthenticated) setIsAuthenticated(true);
    if (setUser) setUser(res.data.user);

    setTimeout(() => {
      navigate("/");
    }, 1000);
  } catch (err) {
    setMessage(err.response?.data?.message || "Invalid email or password");
  }
};


  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Login</button>
        <p className="message">{message}</p>
        <p>Don't have an account? <Link to="/register">Register here</Link></p>
      </form>
    </div>
  );
};

export default Login;
