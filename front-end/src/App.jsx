import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AllMovies from "./pages/AllMovies";
import AboutUs from './pages/AboutUs';
import MovieDetails from "./pages/MovieDetails";
import BookNow from "./pages/BookNow";
import BookSummary from "./pages/BookSummary";
import MyBookings from "./pages/MyBookings";


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  return (
    <Router>
      <Navbar isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/allmovies" element={<AllMovies />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} setUser={setUser} />} />
        <Route path="/movie-details" element={<MovieDetails />} />
        <Route path="/book-now" element={<BookNow />} />
        <Route path="/book-summary" element={<BookSummary />} />
        <Route path="/my-bookings" element={<MyBookings />} />

      </Routes>
    </Router>
  );
}

export default App;
