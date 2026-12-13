const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getDashboardStats,
} = require("../controllers/dashboardController");

// All dashboard routes require authentication
router.use(authMiddleware);

// Get dashboard statistics
router.get("/stats", getDashboardStats);

module.exports = router;