// const Activity = require("../models/Activity");
// const Issue = require("../models/Issue");

// // Get activity history for an issue
// const getIssueActivity = async (req, res) => {
//   try {
//     // Verify issue ownership
//     const issue = await Issue.findOne({
//       _id: req.params.issueId,
//       createdBy: req.user.id,
//     });

//     if (!issue) {
//       return res.status(404).json({
//         success: false,
//         message: "Issue not found.",
//       });
//     }

//     // Fetch activity history
//     const activities = await Activity.find({
//       issue: issue._id,
//     })
//       .populate("user", "name email avatar")
//       .sort({ createdAt: -1 });

//     return res.status(200).json({
//       success: true,
//       count: activities.length,
//       activities,
//     });
//   } catch (error) {
//     console.error("Get activity error:", error.message);

//     return res.status(500).json({
//       success: false,
//       message: "Server error while fetching activity history.",
//     });
//   }
// };

// module.exports = {
//   getIssueActivity,
// };

const Activity = require("../models/Activity");
const Issue = require("../models/Issue");

// Get activity history for a specific issue
const getIssueActivity = async (req, res) => {
  try {
    // Verify that the issue belongs to the logged-in user
    const issue = await Issue.findOne({
      _id: req.params.issueId,
      createdBy: req.user.id,
    });

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: "Issue not found.",
      });
    }

    const activities = await Activity.find({
      issue: issue._id,
      user: req.user.id,
    })
      .populate("user", "name email avatar")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: activities.length,
      activities,
    });
  } catch (error) {
    console.error("Get issue activity error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching activity history.",
    });
  }
};

module.exports = {
  getIssueActivity,
};