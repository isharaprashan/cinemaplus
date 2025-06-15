import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/MovieList.css";

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [editingMovie, setEditingMovie] = useState(null);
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

  const fetchMovies = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/movies/all");
      const data = await res.json();
      setMovies(data);
    } catch (err) {
      console.error("❌ Error fetching movies:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this movie?")) return;

    const res = await fetch(`http://localhost:5000/api/movies/${id}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (res.ok) {
      alert("Movie deleted ✅");
      fetchMovies();
    } else {
      alert(data.message || "Delete failed");
    }
  };

  const handleEditClick = (movie) => {
    setEditingMovie(movie);
    setFormData(movie);
  };

  const handleFormChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    const res = await fetch(`http://localhost:5000/api/movies/${editingMovie.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    if (res.ok) {
      alert("Movie updated ✅");
      setEditingMovie(null);
      fetchMovies();
    } else {
      alert(data.message || "Update failed");
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <div className="movie-list-page">
      <Sidebar />
      <div className="movie-list-container">
        <h2>🎬 Movie List</h2>
        <table>
          <thead>
            <tr>
              <th>Poster</th>
              <th>Movie</th>
              <th>Category</th>
              <th>Date</th>
              <th>Time 1</th>
              <th>Time 2</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {movies.map((movie) => (
              <tr key={movie.id}>
                <td>
                  {movie.imagePath ? (
                    <img
                      src={`http://localhost:5000${movie.imagePath}`}
                      alt={movie.movieName}
                      className="poster-preview"
                    />
                  ) : (
                    <span>No image</span>
                  )}
                </td>
                <td>{movie.movieName}</td>
                <td>{movie.category}</td>
                <td>{movie.date}</td>
                <td>{movie.showTime1}</td>
                <td>{movie.showTime2}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEditClick(movie)}>✏️</button>
                  <button className="delete-btn" onClick={() => handleDelete(movie.id)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Edit Form Modal */}
        {editingMovie && (
          <div className="edit-modal">
            <div className="edit-form">
              <h3>Edit Movie</h3>
              <form onSubmit={handleUpdate}>
                <input name="movieName" value={formData.movieName} onChange={handleFormChange} placeholder="Movie Name" />
                <textarea name="description" value={formData.description} onChange={handleFormChange} placeholder="Description" />
                <input name="category" value={formData.category} onChange={handleFormChange} placeholder="Category" />
                <input name="date" type="date" value={formData.date} onChange={handleFormChange} />
                <input name="showTime1" value={formData.showTime1} onChange={handleFormChange} placeholder="Show Time 1" />
                <input name="showTime2" value={formData.showTime2} onChange={handleFormChange} placeholder="Show Time 2" />
                <input name="ticketNormal" value={formData.ticketNormal} onChange={handleFormChange} placeholder="Normal Price" />
                <input name="ticketVIP" value={formData.ticketVIP} onChange={handleFormChange} placeholder="VIP Price" />
                <input name="ticketBox" value={formData.ticketBox} onChange={handleFormChange} placeholder="Box Price" />
                <button type="submit">Update ✅</button>
                <button type="button" onClick={() => setEditingMovie(null)}>Cancel ❌</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieList;
