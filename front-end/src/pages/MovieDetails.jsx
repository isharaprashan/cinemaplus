import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/MovieDetails.css";

const MovieDetails = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLoginMessage, setShowLoginMessage] = useState(false);

  const movie = state?.movie;

  
  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    if (auth === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  if (!movie) {
    return <div className="movie-details-page">Movie not found!</div>;
  }

  const handleBookNow = () => {
    if (isAuthenticated) {
      navigate("/book-now", { state: { movie } });
    } else {
      setShowLoginMessage(true);
      setTimeout(() => setShowLoginMessage(false), 3000); // Auto-hide message after 3s
    }
  };

  return (
    <div className="movie-details-page">
      <div className="details-card">
        <img
          src={`http://localhost:5000${movie.imagePath}`}
          alt={movie.movieName}
          className="movie-poster"
        />
        <div className="info">
          <h1>{movie.movieName}</h1>
          <p><strong>Description:</strong> {movie.description}</p>
          <p><strong>Genre:</strong> {movie.category}</p>
          <p><strong>Release Date:</strong> {movie.date}</p>
          <p><strong>Showtimes:</strong> {movie.showTime1} & {movie.showTime2}</p>
          <p><strong>Ticket Prices:</strong></p>
          <ul>
            <li>Normal: Rs.{movie.ticketNormal}</li>
            <li>VIP: Rs.{movie.ticketVIP}</li>
            <li>Box: Rs.{movie.ticketBox}</li>
          </ul>

          <button className="book-btn" onClick={handleBookNow}>
            Book Now
          </button>

          {/* Login Alert */}
          {showLoginMessage && (
            <p className="login-warning">⚠️ Please login to book tickets.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
