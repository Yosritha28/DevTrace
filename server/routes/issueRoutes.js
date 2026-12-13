
const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createIssue,
  getIssues,
  getIssueById,
  updateIssue,
  deleteIssue,
} = require("../controllers/issueController");

// All issue routes require authentication
router.use(authMiddleware);

// Create a new issue
router.post("/", createIssue);

// Get all issues
router.get("/", getIssues);

// Get a single issue
router.get("/:id", getIssueById);

// Update an issue
router.put("/:id", updateIssue);

// Delete an issue
router.delete("/:id", deleteIssue);

module.exports = router;
