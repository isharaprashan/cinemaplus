import React from "react";
import "../styles/nowshowing.css";

const movies = [
  { title: "Karate Kid: Legends", image: "/images/karate.jfif" },
  { title: "Mission: Impossible – The Final Reckoning", image: "/images/mis.jfif" },
  { title: "Retro", image: "/images/retro.jpg" },
  { title: "Final Destination - Bloodlines", image: "/images/final.jpg" },
  { title: "දේවි කුසුමාසන", image: "/images/devi.jpg" },
  { title: "වාලම්පුරි", image: "/images/walampuri.jpg" },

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
