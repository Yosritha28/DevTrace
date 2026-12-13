const Issue = require("../models/Issue");

// Get dashboard statistics
const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.id;

    // Total issues created by the logged-in user
    const totalIssues = await Issue.countDocuments({
      createdBy: userId,
    });

    // Count issues by status
    const openIssues = await Issue.countDocuments({
      createdBy: userId,
      status: "Open",
    });

    const inProgressIssues = await Issue.countDocuments({
      createdBy: userId,
      status: "In Progress",
    });

    const underReviewIssues = await Issue.countDocuments({
      createdBy: userId,
      status: "Under Review",
    });

    const resolvedIssues = await Issue.countDocuments({
      createdBy: userId,
      status: "Resolved",
    });

    const reopenedIssues = await Issue.countDocuments({
      createdBy: userId,
      status: "Reopened",
    });

    // Count issues by severity
    const severityStats = await Issue.aggregate([
      {
        $match: {
          createdBy: new (require("mongoose").Types.ObjectId)(userId),
        },
      },
      {
        $group: {
          _id: "$severity",
          count: { $sum: 1 },
        },
      },
    ]);

    return res.status(200).json({
      success: true,
      stats: {
        totalIssues,
        openIssues,
        inProgressIssues,
        underReviewIssues,
        resolvedIssues,
        reopenedIssues,
        severityStats,
      },
    });
  } catch (error) {
    console.error("Dashboard stats error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching dashboard statistics.",
    });
  }
};

module.exports = {
  getDashboardStats,
};