const db = require("../db");

exports.addMovie = (req, res) => {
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
    image
  } = req.body;

  const sql = `INSERT INTO movies 
    (movieName, description, category, date, showTime1, showTime2, ticketNormal, ticketVIP, ticketBox, image)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(
    sql,
    [movieName, description, category, date, showTime1, showTime2, ticketNormal, ticketVIP, ticketBox, image],
    (err, result) => {
      if (err) {
        console.error("Error adding movie:", err);
        res.status(500).json({ message: "Something went wrong" });
      } else {
        res.status(201).json({ message: "Movie added successfully" });
      }
    }
  );
};

exports.getAllMovies = (req, res) => {
  const sql = "SELECT * FROM movies ORDER BY id DESC";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching movies:", err);
      res.status(500).json({ message: "Something went wrong" });
    } else {
      res.status(200).json(results);
    }
  });
};

exports.deleteMovie = (req, res) => {
  const movieId = req.params.id;
  const sql = "DELETE FROM movies WHERE id = ?";
  db.query(sql, [movieId], (err, result) => {
    if (err) {
      console.error("Error deleting movie:", err);
      res.status(500).json({ message: "Something went wrong" });
    } else {
      res.status(200).json({ message: "Movie deleted successfully" });
    }
  });
};
