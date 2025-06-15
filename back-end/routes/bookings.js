const express = require("express");
const router = express.Router();
const db = require("../db"); // DB connection file

// Save booking
router.post("/save-booking", (req, res) => {
  const {
    email,
    movieId,
    movieName,
    date,
    time,
    seatNumbers,
    quantityNormal,
    quantityVIP,
    quantityBox,
    totalPrice,
    paymentStatus,
    orderId,
  } = req.body;

  const getUserIdQuery = "SELECT id FROM users WHERE email = ?";

  db.query(getUserIdQuery, [email], (err, userResult) => {
    if (err || userResult.length === 0) {
      console.error("Error fetching user ID:", err);
      return res.status(400).json({ message: "User not found" });
    }

    const userId = userResult[0].id;

    const insertBookingQuery = `INSERT INTO bookings 
      (user_id, movie_id, movie_name, booking_date, booking_time, seats, ticket_normal, ticket_vip, ticket_box, total_price, payment_status, order_id) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const values = [
      userId,
      movieId,
      movieName,
      date,
      time,
      seatNumbers,
      quantityNormal,
      quantityVIP,
      quantityBox,
      totalPrice,
      paymentStatus,
      orderId,
    ];

    db.query(insertBookingQuery, values, (err, result) => {
      if (err) {
        console.error("Error saving booking:", err);
        return res.status(500).json({ message: "Error saving booking" });
      }

      res.json({ message: "Booking saved successfully" });
    });
  });
});


// Get bookings for a user
router.get("/user/:userId", (req, res) => {
  const userId = req.params.userId; 

  const sql = "SELECT * FROM bookings WHERE user_id = ? ORDER BY id DESC";

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("Error fetching bookings:", err);
      return res.status(500).json({ message: "Error fetching bookings" });
    }

    res.json(results);
  });
});

// Get booked seats for a specific movie, date, and time
router.get("/booked-seats", (req, res) => {
  const { movieId, date, time } = req.query;

  const sql = `SELECT seats FROM bookings 
               WHERE movie_id = ? AND booking_date = ? AND booking_time = ?`;

  db.query(sql, [movieId, date, time], (err, results) => {
    if (err) {
      console.error("Error fetching booked seats:", err);
      return res.status(500).json({ message: "Error fetching booked seats" });
    }

    const allBooked = results
      .map((row) => row.seats.split(",")) // Split V1-4,V1-5,... into arrays
      .flat(); // Flatten into one big array

    res.json(allBooked);
  });
});

// Get all bookings (Admin use)
// Get all bookings (Admin use - no user join)
router.get("/all", (req, res) => {
  const sql = `SELECT * FROM bookings ORDER BY id DESC`;

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching all bookings:", err);
      return res.status(500).json({ message: "Error fetching bookings" });
    }

    res.json(results);
  });
});

//delete bookings
router.delete("/:orderId", (req, res) => {
  const { orderId } = req.params;

  const sql = "DELETE FROM bookings WHERE order_id = ?";
  db.query(sql, [orderId], (err, result) => {
    if (err) {
      console.error("Error deleting booking:", err);
      return res.status(500).json({ message: "Failed to delete booking" });
    }

    res.json({ message: "Booking deleted successfully" });
  });
});



// Notify admin of cancellation request
router.post("/cancel", (req, res) => {
  const { orderId } = req.body;

  const sql = "INSERT INTO cancellations (order_id, requested_at) VALUES (?, NOW())";

  db.query(sql, [orderId], (err, result) => {
    if (err) {
      console.error("Error logging cancellation:", err);
      return res.status(500).json({ message: "Error logging cancellation" });
    }

    res.json({ message: "Cancellation request sent to admin" });
  });
});

// Get all cancellation requests (admin)
router.get("/cancellations", (req, res) => {
  const sql = `
    SELECT c.id, c.order_id, c.requested_at, b.movie_name
    FROM cancellations c
    JOIN bookings b ON c.order_id = b.order_id
    ORDER BY c.requested_at DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching cancellations:", err);
      return res.status(500).json({ message: "Error fetching cancellations" });
    }

    res.json(results);
  });
});

  // notification 
  router.get("/user-notifications/:userId", (req, res) => {
  const userId = req.params.userId;

  const sql = `SELECT order_id, status, created_at 
               FROM cancellations 
               WHERE user_id = ? 
               ORDER BY created_at DESC`;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("Error fetching user notifications:", err);
      return res.status(500).json({ message: "Failed to fetch notifications" });
    }

    res.json(results);
  });
});

// Delete cancellation by order ID
router.delete("/cancellation/:orderId", (req, res) => {
  const { orderId } = req.params;

  const sql = `DELETE FROM cancellations WHERE order_id = ?`;
  db.query(sql, [orderId], (err, result) => {
    if (err) {
      console.error("Failed to delete cancellation:", err);
      return res.status(500).json({ message: "Failed to delete cancellation" });
    }

    res.json({ message: "Cancellation request deleted" });
  });
});


module.exports = router;



