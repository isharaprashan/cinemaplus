import React, { useEffect, useRef } from "react";
import "../styles/gallery.css";

const images = [
  { src: "/images/hall.jpg", title: "Movie Hall" },
  { src: "/images/box.jpg", title: "Box Seats" },
  { src: "/images/carpark.jpg", title: "Our CarPark" },
  { src: "/images/balcony.jpg", title: "Balcony" },
  { src: "/images/seats.jpg", title: "All Seat Organize" },
];

const Gallery = () => {
  const galleryRef = useRef(null);

  useEffect(() => {
    // Removed scroll-based zoom, now using hover effects
  }, []);

  return (
    <div className="gallery-section">
      <h2>Gallery</h2>
      <div className="gallery-container" ref={galleryRef}>
        <div className="gallery-collage">
          {images.map((image, index) => (
            <div className="gallery-card" key={index}>
              <img src={image.src} alt={image.title} />
              <h4>{image.title}</h4>
            </div>
          ))}
        </div>
        <button className="load-more-btn">Load More</button>
      </div>
    </div>
  );
};

export default Gallery;