import React from "react";
import Sidebar from "../components/Sidebar";

const AdminDashboard = () => {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "220px", padding: "20px", width: "100%" }}>
        <h1>Welcome to the Admin Dashboard</h1>
        {/* Your content goes here */}
      </div>
    </div>
  );
};

export default AdminDashboard;
