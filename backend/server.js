const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes");
const assignmentRoutes =
require("./routes/assignmentRoutes");

const quizRoutes =
require("./routes/quizRoutes");
const uploadRoutes =
require("./routes/uploadRoutes");
const userRoutes =
require("./routes/userRoutes");


const app = express();

// Middleware
app.use(cors());
app.use(express.json());


// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:");
    console.error(err);
  });

// Test Route
app.get("/", (req, res) => {
  res.send("LMS Backend Running Successfully");
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/auth", authRoutes);

app.use("/api/courses", courseRoutes);

app.use(
  "/api/assignments",
  assignmentRoutes
);

app.use(
  "/api/quizzes",
  quizRoutes
);
app.use(
  "/api/upload",
  uploadRoutes
);

app.use(
  "/uploads",
  express.static("uploads")
);

app.use(
  "/api/users",
  userRoutes
);
// Handle Invalid Routes
app.use((req, res) => {
  res.status(404).json({
    message: "Route Not Found",
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server Running on Port ${PORT}`);
});