
const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  addComment,
  getComments,
} = require("../controllers/commentController");

// All comment routes require authentication
router.use(authMiddleware);

// Add a comment to an issue
router.post("/:issueId", addComment);

// Get comments for an issue
router.get("/:issueId", getComments);

module.exports = router;
