import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/MovieDetails.css";

const MovieDetails = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const movie = state?.movie;

  if (!movie) {
    return <div className="movie-details-page">Movie not found!</div>;
  }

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
          <button className="book-btn" onClick={() => navigate("/book-now", { state: { movie } })}>
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
