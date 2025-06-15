import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AdminRegister from "./pages/AdminRegister";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AddMovie from "./pages/AddMovie";
import MovieList from "./pages/MovieList";
import Bookings from "./pages/Bookings";
import Messages from "./pages/Messages";

const Home = () => <h1 style={{ textAlign: "center" }}>Welcome to Admin Panel</h1>;

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Redirect from "/" to "/admin/login" */}
        <Route path="/" element={<Navigate to="/admin/login" />} />
        
        {/* Admin Auth Routes */}
        <Route path="/admin/register" element={<AdminRegister />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        
        {/* Admin Dashboard and Pages */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/add-movie" element={<AddMovie />} />
        
        {/* Movie List Route under /admin */}
        <Route path="/admin/movie-list" element={<MovieList />} />
        <Route path="/admin/bookings" element={<Bookings />} />
        <Route path="/messages" element={<Messages />} />
      </Routes>
    </Router>
  );
};

export default App;
