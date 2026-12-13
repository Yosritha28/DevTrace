// const express = require("express");

// const router = express.Router();

// const authMiddleware = require("../middleware/authMiddleware");

// const {
//   getIssueActivity,
// } = require("../controllers/activityController");

// // All activity routes require authentication
// router.use(authMiddleware);

// // Get activity history for an issue
// router.get("/:issueId", getIssueActivity);

// module.exports = router;

const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { getIssueActivity } = require("../controllers/activityController");

// All activity routes require authentication
router.use(authMiddleware);

// Get activity history for an issue
router.get("/:issueId", getIssueActivity);

module.exports = router;