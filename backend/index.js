const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

// Load env variables
dotenv.config();

// Create app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// DB connect
connectDB();

// Test route
app.get("/", (req, res) => {
  res.send("🚀 API is running successfully");
});

// Handle undefined routes (optional but good)
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// PORT
const PORT = process.env.PORT || 5000;

// Start server (MOST IMPORTANT PART)
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});