// routes/movieRoutes.js

const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const db = require("../db");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Add movie route
router.post("/add", upload.single("poster"), (req, res) => {
  const {
    movieName,
    description,
    category,
    date,
    showTime1,
    showTime2,
    ticketNormal,
    ticketVIP,
    ticketBox,
  } = req.body;

  const imagePath = req.file ? `/uploads/${req.file.filename}` : "";

  const sql = `
    INSERT INTO movies 
    (movie_name, description, category, release_date, show_time1, show_time2, ticket_normal, ticket_vip, ticket_box, image_path)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    movieName,
    description,
    category,
    date,
    showTime1,
    showTime2,
    ticketNormal,
    ticketVIP,
    ticketBox,
    imagePath,
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("❌ SQL Insert error:", err.sqlMessage);
      return res.status(500).json({ success: false, message: err.sqlMessage });
    }

    res.status(201).json({ success: true, message: "✅ Movie added successfully!" });
  });
});

// New route to fetch all movies
router.get("/all", (req, res) => {
  const sql = "SELECT * FROM movies";

  db.query(sql, (err, results) => {
    if (err) {
      console.error("❌ SQL Fetch error:", err.sqlMessage);
      return res.status(500).json({ success: false, message: err.sqlMessage });
    }

    const formattedMovies = results.map((movie) => ({
      id: movie.id,
      movieName: movie.movie_name,
      description: movie.description,
      category: movie.category,
      date: movie.release_date,
      showTime1: movie.show_time1,
      showTime2: movie.show_time2,
      ticketNormal: movie.ticket_normal,
      ticketVIP: movie.ticket_vip,
      ticketBox: movie.ticket_box,
      imagePath: movie.image_path,
    }));

    res.json(formattedMovies);
  });
});

// Delete movie by ID
router.delete("/:id", (req, res) => {
  const movieId = req.params.id;

  const sql = "DELETE FROM movies WHERE id = ?";
  db.query(sql, [movieId], (err, result) => {
    if (err) {
      console.error("❌ Delete error:", err.sqlMessage);
      return res.status(500).json({ success: false, message: err.sqlMessage });
    }

    res.json({ success: true, message: "✅ Movie deleted successfully!" });
  });
});

// Update movie by ID
router.put("/:id", (req, res) => {
  const movieId = req.params.id;
  const {
    movieName,
    description,
    category,
    date,
    showTime1,
    showTime2,
    ticketNormal,
    ticketVIP,
    ticketBox,
  } = req.body;

  const sql = `
    UPDATE movies SET
      movie_name = ?, description = ?, category = ?, release_date = ?, 
      show_time1 = ?, show_time2 = ?, ticket_normal = ?, 
      ticket_vip = ?, ticket_box = ?
    WHERE id = ?
  `;

  const values = [
    movieName,
    description,
    category,
    date,
    showTime1,
    showTime2,
    ticketNormal,
    ticketVIP,
    ticketBox,
    movieId,
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("❌ Update error:", err.sqlMessage);
      return res.status(500).json({ success: false, message: err.sqlMessage });
    }

    res.json({ success: true, message: "✅ Movie updated successfully!" });
  });
});


module.exports = router;
