import React from "react";
import "../styles/upcoming.css";

const upcomingMovies = [
  { title: "Smurfs", image: "/images/upcoming1.jpg" },
  { title: "Sikandhr", image: "/images/upcoming2.jpg" },
  { title: "21 Bridges", image: "/images/upcoming3.jpg" },
  { title: "Creed 3", image: "/images/upcoming4.jpg" },
  { title: "Retro", image: "/images/upcoming5.jpg" },
  { title: "Brad Pitt", image: "/images/upcoming6.jpg" },
  // Add as many upcoming movies as you want
];

const UpcomingMovies = () => {
  return (
    <div className="upcoming-movies-section">
      <h2>Upcoming Movies</h2>
      <div className="upcoming-scroll-container">
        <div className="upcoming-movies-track">
          {upcomingMovies.map((movie, index) => (
            <div className="upcoming-movie-card" key={index}>
              <img src={movie.image} alt={movie.title} />
              <h4>{movie.title}</h4>
            </div>
          ))}
          {/* Duplicate again for smooth infinite loop */}
          {upcomingMovies.map((movie, index) => (
            <div className="upcoming-movie-card" key={index + upcomingMovies.length}>
              <img src={movie.image} alt={movie.title} />
              <h4>{movie.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UpcomingMovies;
