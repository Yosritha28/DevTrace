
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "DevTrace API is running",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`DevTrace server running on port ${PORT}`);
});
