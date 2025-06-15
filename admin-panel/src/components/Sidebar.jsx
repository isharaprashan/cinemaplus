import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // You can clear auth tokens here if you're using them
    navigate("/admin/login");
  };

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">CinemaPlus Admin</h2>
      <nav className="sidebar-nav">
        <Link to="/admin/add-movie">🎬 Add Movie</Link>
        <Link to="/admin/movie-list">🎞️ Movie List</Link>
        <Link to="/admin/bookings">📖 Bookings</Link>
        <Link to="/messages">🔔 Messages</Link>
        <button className="logout-btn" onClick={handleLogout}>🚪 Logout</button>
      </nav>
    </div>
  );
};

export default Sidebar;
