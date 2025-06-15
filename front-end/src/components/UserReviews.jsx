import React, { useEffect, useRef, useState } from "react";
import "../styles/userreviews.css";

const UserReviews = () => {
  const sectionRef = useRef(null);
  const [reviews, setReviews] = useState([]);
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        }
      },
      { threshold: 0.5 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    // Fetch reviews on component mount
    fetch("http://localhost:5000/api/reviews")
      .then((res) => res.json())
     . then((data) => setReviews(data))
      .catch((err) => console.error("Error fetching reviews:", err));

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (comment.trim() && name.trim()) {
      fetch("http://localhost:5000/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, comment }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.message === "Review saved successfully") {
            setReviews([...reviews, { id: data.id, name, comment, created_at: new Date().toLocaleString() }]);
            setComment("");
            setName("");
          }
        })
        .catch((err) => console.error("Error saving review:", err));
    }
  };

  return (
    <div className="user-reviews-section" ref={sectionRef}>
      <h2>User Reviews</h2>
      <div className="user-reviews-container">
        <form className="review-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <textarea
            placeholder="Write your review..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
          ></textarea>
          <button type="submit">Submit Review</button>
        </form>
        <div className="reviews-list">
          {reviews.map((review, index) => (
            <div className="review-card" key={review.id || index} style={{ '--index': index }}>
              <h3>{review.name}</h3>
              <p>{review.comment}</p>
              <small>{review.created_at || review.time}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserReviews;