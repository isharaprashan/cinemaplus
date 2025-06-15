import React from "react";
import "../styles/AboutUs.css";
import Footer from '../components/Footer';

const AboutUs = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "f98e8de0-62a7-4a9e-93ad-e2855905007e");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About Cinema Plus</h1>
        <p>Where stories come alive on the big screen!</p>
      </div>

      <div className="about-content">
        <h2>Our Story</h2>
        <p>
          Cinema Plus was born from a passion for storytelling and a love for cinema. 
          Since opening our doors, we have been committed to providing the ultimate movie experience with the best picture, sound, and comfort. 
          Our theaters are equipped with state-of-the-art technology, cozy seating, and an atmosphere that makes every movie special.
        </p>

        <h2>Why Choose Us?</h2>
        <ul>
          <li>🎬 Ultra HD Screens & Dolby Atmos Sound</li>
          <li>🍿 Delicious Food and Beverages</li>
          <li>🛋️ VIP Seating Experience</li>
          <li>🎟️ Easy Online Ticket Booking</li>
          <li>⭐ Friendly Customer Service</li>
        </ul>
      </div>

      <div className="contact-section">
        <h2>Contact Us</h2>
        <p>We’d love to hear from you!</p>
        <div className="contact-info">
          <p><strong>📍 Address:</strong> No 36, Maho , Kurunegala</p>
          <p><strong>📞 Phone:</strong> +94 71 234 5678</p>
          <p><strong>📧 Email:</strong> contact@cinemaplus.com</p>
        </div>

        <div className="contact-form">
          <form onSubmit={onSubmit}>
            <input type="text" name="name" placeholder="Your Name" required/>
            <input type="email" name="email" placeholder="Your Email" required/>
            <textarea name="message" placeholder="Your Message" required></textarea>
            <button type="submit">Send Message</button>
          </form>
          <span>{result}</span>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default AboutUs;