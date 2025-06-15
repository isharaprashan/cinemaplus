import React, { useEffect, useRef } from "react";
import "../styles/whychooseus.css";

const WhyChooseUs = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        }
      },
      { threshold: 0.5 } // Trigger when 50% of the section is visible
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <div className="why-choose-us-section" ref={sectionRef}>
      <h2>Why Choose Us</h2>
      <div className="why-choose-us-container">
        <div className="why-choose-us-card">
          <i className="fas fa-film fa-3x"></i> {/* Big icon for Premium Quality */}
          <h3>Premium Quality</h3>
          <p>Experience top-notch movie quality with state-of-the-art technology.</p>
        </div>
        <div className="why-choose-us-card">
          <i className="fas fa-ticket-alt fa-3x"></i> {/* Big icon for Easy Booking */}
          <h3>Easy Booking</h3>
          <p>Book your tickets seamlessly with our user-friendly platform.</p>
        </div>
        <div className="why-choose-us-card">
          <i className="fas fa-gift fa-3x"></i> {/* Big icon for Exclusive Offers */}
          <h3>Exclusive Offers</h3>
          <p>Enjoy special discounts and promotions for our loyal customers.</p>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;