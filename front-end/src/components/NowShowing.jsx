import React from "react";
import "../styles/nowshowing.css";

const movies = [
  { title: "Blade Runner 2045", image: "/images/movie1.jpg" },
  { title: "Oppenheimer", image: "/images/movie2.jpg" },
  { title: "Star Wars", image: "/images/movie3.jpg" },
  { title: "Annette", image: "/images/movie4.jpg" },
  { title: "Sulthan", image: "/images/movie5.jpg" },
  { title: "Space", image: "/images/movie6.jpg" },

];

const NowShowing = () => {
  return (
    <div className="now-showing-section">
      <h2>Now Showing</h2>
      <div className="scroll-container">
        <div className="movies-track">
          {movies.map((movie, index) => (
            <div className="movie-card" key={index}>
              <img src={movie.image} alt={movie.title} />
              <h4>{movie.title}</h4>
            </div>
          ))}
          {/* duplicate again for smooth infinite loop */}
          {movies.map((movie, index) => (
            <div className="movie-card" key={index + movies.length}>
              <img src={movie.image} alt={movie.title} />
              <h4>{movie.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NowShowing;
