import React, { useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import "../styles/AddMovie.css";

const AddMovie = () => {
  const [formData, setFormData] = useState({
    movieName: "",
    description: "",
    category: "",
    date: "",
    showTime1: "",
    showTime2: "",
    ticketNormal: "",
    ticketVIP: "",
    ticketBox: "",
  });

  const [poster, setPoster] = useState(null);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePosterChange = (e) => {
    setPoster(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    const data = new FormData();
    data.append("poster", poster);
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    try {
      const res = await axios.post("http://localhost:5000/api/movies/add", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setStatus("✅ Movie added successfully!");
      setFormData({
        movieName: "",
        description: "",
        category: "",
        date: "",
        showTime1: "",
        showTime2: "",
        ticketNormal: "",
        ticketVIP: "",
        ticketBox: "",
      });
      setPoster(null);
    } catch (err) {
      console.error("❌ Error adding movie:", err);
      setStatus("❌ Failed to add movie. Please try again.");
    }
  };

  return (
    <div className="admin-container">
      <Sidebar />
      <div className="add-movie-container">
        <div className="form-header">
          <h2>Add New Movie</h2>
          <p>Fill in the details below to add a new movie to the system</p>
        </div>
        
        {status && (
          <div className={`status-message ${status.includes("✅") ? "success" : "error"}`}>
            {status}
          </div>
        )}

        <form onSubmit={handleSubmit} encType="multipart/form-data" className="movie-form">
          <div className="form-row">
            <div className="form-group">
              <label>Movie Title</label>
              <input 
                name="movieName" 
                type="text" 
                placeholder="Enter movie title" 
                value={formData.movieName} 
                onChange={handleChange} 
                required 
              />
            </div>
            
            <div className="form-group">
              <label>Category</label>
              <input 
                name="category" 
                type="text" 
                placeholder="Enter category" 
                value={formData.category} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea 
              name="description" 
              placeholder="Enter movie description" 
              value={formData.description} 
              onChange={handleChange} 
              required 
              rows="4"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Release Date</label>
              <input 
                name="date" 
                type="date" 
                value={formData.date} 
                onChange={handleChange} 
                required 
              />
            </div>
            
            <div className="form-group">
              <label>Show Time 1</label>
              <input 
                name="showTime1" 
                type="time" 
                value={formData.showTime1} 
                onChange={handleChange} 
                required 
              />
            </div>
            
            <div className="form-group">
              <label>Show Time 2</label>
              <input 
                name="showTime2" 
                type="time" 
                value={formData.showTime2} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Normal Ticket Price (Rs)</label>
              <input 
                name="ticketNormal" 
                type="number" 
                placeholder="Enter price" 
                value={formData.ticketNormal} 
                onChange={handleChange} 
                required 
                min="0"
                step="0.01"
              />
            </div>
            
            <div className="form-group">
              <label>VIP Ticket Price (Rs)</label>
              <input 
                name="ticketVIP" 
                type="number" 
                placeholder="Enter price" 
                value={formData.ticketVIP} 
                onChange={handleChange} 
                required 
                min="0"
                step="0.01"
              />
            </div>
            
            <div className="form-group">
              <label>Box Ticket Price (Rs)</label>
              <input 
                name="ticketBox" 
                type="number" 
                placeholder="Enter price" 
                value={formData.ticketBox} 
                onChange={handleChange} 
                required 
                min="0"
                step="0.01"
              />
            </div>
          </div>

          <div className="form-group file-upload">
            <label>Movie Poster</label>
            <div className="file-input-wrapper">
              <input 
                type="file" 
                accept="image/*" 
                onChange={handlePosterChange} 
                required 
              />
              <span className="file-input-label">
                {poster ? poster.name : "Choose a file..."}
              </span>
            </div>
          </div>

          <button type="submit" className="submit-btn">
            Add Movie
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddMovie;