import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Navbar.css";

const Navbar = ({ isAuthenticated, setIsAuthenticated }) => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const userId = localStorage.getItem("userId");

  // Init auth state from localStorage
  useEffect(() => {
    const storedAuth = localStorage.getItem("isAuthenticated");
    if (storedAuth === "true") {
      setIsAuthenticated(true);
    }
  }, [setIsAuthenticated]);

  // Update localStorage
  useEffect(() => {
    localStorage.setItem("isAuthenticated", isAuthenticated);
  }, [isAuthenticated]);

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.setItem("isAuthenticated", "false");
    navigate("/");
  };

  const fetchNotifications = () => {
    axios
      .get(`http://localhost:5000/api/bookings/user-notifications/${userId}`)
      .then((res) => setNotifications(res.data))
      .catch((err) => console.error("Failed to fetch notifications", err));
  };

  useEffect(() => {
    if (userId) {
      fetchNotifications();
    }
  }, [userId]);

  return (
    <nav className="navbar">
      <div className="logo"></div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/allmovies">All Movies</Link>
        <Link to="/about">About Us</Link>

        {isAuthenticated ? (
          <>
            <Link to="/my-bookings">My Bookings</Link>

            {/* Notification Bell */}
            <div className="notification-wrapper">
              <span
                className="notification-icon"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                🔔
                {notifications.length > 0 && (
                  <span className="notif-count">{notifications.length}</span>
                )}
              </span>

              {showDropdown && (
                <div className="notification-dropdown">
                  {notifications.length === 0 ? (
                    <p>No notifications</p>
                  ) : (
                    notifications.map((n, idx) => (
                      <div key={idx} className="notification-item">
                        <p>
                          Order <strong>{n.order_id}</strong>:{" "}
                          <span
                            style={{
                              color: n.status === "accepted" ? "green" : "red",
                            }}
                          >
                            {n.status.charAt(0).toUpperCase() + n.status.slice(1)}
                          </span>
                        </p>
                        <small>{new Date(n.created_at).toLocaleString()}</small>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
