import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../styles/AdminAuth.css";

const AdminRegister = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/admin/register", form);
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="admin-auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Admin Register</h2>
        <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Register</button>
        <p className="auth-message">{message}</p>
        <p className="switch-link">
          Already have an account? <Link to="/admin/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default AdminRegister;
