const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {
  const { name, comment } = req.body;

  if (!name || !comment) {
    return res.status(400).json({ message: "Name and comment are required" });
  }

  const query = "INSERT INTO reviews (name, comment) VALUES (?, ?)";
  db.query(query, [name, comment], (err, result) => {
    if (err) {
      console.error("Error inserting review:", err);
      return res.status(500).json({ message: "Error saving review" });
    }
    res.status(201).json({ message: "Review saved successfully", id: result.insertId });
  });
});

router.get("/", (req, res) => {
  const query = "SELECT * FROM reviews ORDER BY created_at DESC";
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching reviews:", err);
      return res.status(500).json({ message: "Error fetching reviews" });
    }
    res.status(200).json(results);
  });
});

module.exports = router;