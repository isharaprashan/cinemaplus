import React from "react";
import Sidebar from "../components/Sidebar";
import "../styles/MovieList.css"; 
const AdminDashboard = () => {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "220px", padding: "30px", width: "100%", backgroundColor: "#121212", minHeight: "100vh", color: "#fff", fontFamily: "'Segoe UI', sans-serif" }}>
        <h1 style={{ color: "#ffcc00", textAlign: "center", marginBottom: "20px" }}>
          Welcome to the Admin Dashboard
        </h1>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <img src="/logo.png" alt="CinemaPlus Logo" className="dashboard-logo" />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
