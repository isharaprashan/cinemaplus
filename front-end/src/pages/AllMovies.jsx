import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/AllMovies.css";
import Footer from '../components/Footer';

const AllMovies = () => {
  const navigate = useNavigate();
  const [allMovies, setAllMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/movies/all");
        setAllMovies(res.data);
      } catch (err) {
        console.error("Failed to fetch movies:", err);
      }
    };

    fetchMovies();
  }, []);

  const filteredMovies = allMovies.filter((movie) =>
    movie.movieName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleView = (movie) => {
    navigate("/movie-details", { state: { movie } });
  };

  return (
    <div className="all-movies-page">
      <h1>All Movies</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search movies by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="movies-grid">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <div className="movie-card" key={movie.id}>
              <img
                src={`http://localhost:5000${movie.imagePath}`}
                alt={movie.movieName}
                onClick={() => handleView(movie)}
              />
              <h3>{movie.movieName}</h3>
              <p>{movie.category}</p>
              <button className="view-btn" onClick={() => handleView(movie)}>
                View
              </button>
            </div>
          ))
        ) : (
          <p className="no-movies-msg">No movies found.</p>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default AllMovies;
