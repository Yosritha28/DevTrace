const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getIssueTriage,
} = require("../controllers/triageController");

// All triage routes require authentication
router.use(authMiddleware);

// Get Smart Triage result for an issue
router.get("/:issueId", getIssueTriage);

module.exports = router;