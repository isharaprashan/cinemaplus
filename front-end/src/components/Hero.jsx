import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/hero.css";


const images = [
  "/images/hero1.jpg",
  "/images/hero2.jpg",
  "/images/hero3.jpg",
  "/images/hero4.jpg",
  "/images/hero5.jpg",
  "/images/hero6.jpg",
  "/images/hero7.jpg",
  "/images/hero8.jpg",
];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 6000); // Increased to 6 seconds to match typing duration

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="hero"
      style={{ backgroundImage: `url(${images[currentIndex]})` }}
    >
      <div className="hero-overlay">
        <h1>
          <span className="typing debug" data-text="Welcome to Cinema Plus">
            Welcome to Cinema Plus {/* Fallback text */}
          </span>
        </h1>
        <p>Book your favorite movies now!</p>
        <Link to="/allmovies" className="book-now-btn">
          Book Now
        </Link>
      </div>
    </div>
  );
};

export default Hero;