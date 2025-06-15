const express = require("express");
const cors = require("cors");
const path = require("path");

// Routes
const authRoutes = require("./routes/auth");           // User auth
const adminRoutes = require("./routes/adminRoutes");   // Admin auth
const movieRoutes = require("./routes/movieRoutes");   // Movie CRUD
const bookingsRoute = require("./routes/bookings");
const reviewsRoutes = require("./routes/reviewsRoutes");

const app = express();
const PORT = process.env.PORT || 5000;


// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (for uploaded images)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/movies", movieRoutes);
app.use("/", bookingsRoute);
app.use("/api/bookings", bookingsRoute);
app.use("/api/reviews", reviewsRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("🎬 CinemaPlus Backend Running");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
