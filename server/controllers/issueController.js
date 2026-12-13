
const Issue = require("../models/Issue");
const Activity = require("../models/Activity");

// Create a new issue
const createIssue = async (req, res) => {
  try {
    const {
      title,
      description,
      reproductionSteps,
      expectedResult,
      actualResult,
      severity,
      priority,
      environment,
      assignee,
      affectedUserImpact,
    } = req.body;

    // Validate required fields
    if (!title || !description || !severity || !priority) {
      return res.status(400).json({
        success: false,
        message: "Title, description, severity, and priority are required.",
      });
    }

    // Generate issue key
    const issueCount = await Issue.countDocuments();
    const issueKey = `DEV-${String(issueCount + 1).padStart(3, "0")}`;

    // Create issue
    const issue = await Issue.create({
      issueKey,
      title,
      description,
      reproductionSteps,
      expectedResult,
      actualResult,
      severity,
      priority,
      environment,
      assignee,
      affectedUserImpact,
      createdBy: req.user.id,
    });

    // Record activity
    await Activity.create({
      issue: issue._id,
      user: req.user.id,
      action: "created",
      description: `Issue ${issueKey} was created.`,
    });

    return res.status(201).json({
      success: true,
      message: "Issue created successfully.",
      issue,
    });
  } catch (error) {
    console.error("Create issue error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error while creating issue.",
    });
  }
};

// Get all issues belonging to the logged-in user
const getIssues = async (req, res) => {
  try {
    const { search, status, severity, priority, sort } = req.query;

    const filter = {
      createdBy: req.user.id,
    };

    // Search by title or description
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    // Apply filters
    if (status) filter.status = status;
    if (severity) filter.severity = severity;
    if (priority) filter.priority = priority;

    // Apply sorting
    let sortOption = { createdAt: -1 };

    if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    } else if (sort === "priority") {
      sortOption = { priority: 1 };
    }

    const issues = await Issue.find(filter).sort(sortOption);

    return res.status(200).json({
      success: true,
      count: issues.length,
      issues,
    });
  } catch (error) {
    console.error("Get issues error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching issues.",
    });
  }
};

// Get a single issue
const getIssueById = async (req, res) => {
  try {
    const issue = await Issue.findOne({
      _id: req.params.id,
      createdBy: req.user.id,
    });

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: "Issue not found.",
      });
    }

    return res.status(200).json({
      success: true,
      issue,
    });
  } catch (error) {
    console.error("Get issue error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching issue.",
    });
  }
};

// Update an issue
const updateIssue = async (req, res) => {
  try {
    const issue = await Issue.findOne({
      _id: req.params.id,
      createdBy: req.user.id,
    });

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: "Issue not found.",
      });
    }

    const allowedFields = [
      "title",
      "description",
      "reproductionSteps",
      "expectedResult",
      "actualResult",
      "severity",
      "priority",
      "status",
      "environment",
      "assignee",
      "affectedUserImpact",
    ];

    const changes = {};
    const statusChanged = req.body.status && req.body.status !== issue.status;

    // Update only allowed fields
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        changes[field] = {
          from: issue[field],
          to: req.body[field],
        };

        issue[field] = req.body[field];
      }
    });

    await issue.save();

    // Record activity
    await Activity.create({
      issue: issue._id,
      user: req.user.id,
      action: statusChanged ? "status_changed" : "updated",
      description: statusChanged
        ? `Issue ${issue.issueKey} status changed to ${issue.status}.`
        : `Issue ${issue.issueKey} was updated.`,
      changes,
    });

    return res.status(200).json({
      success: true,
      message: "Issue updated successfully.",
      issue,
    });
  } catch (error) {
    console.error("Update issue error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error while updating issue.",
    });
  }
};

// Delete an issue
const deleteIssue = async (req, res) => {
  try {
    const issue = await Issue.findOne({
      _id: req.params.id,
      createdBy: req.user.id,
    });

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: "Issue not found.",
      });
    }

    await Activity.deleteMany({ issue: issue._id });
    await issue.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Issue deleted successfully.",
    });
  } catch (error) {
    console.error("Delete issue error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error while deleting issue.",
    });
  }
};

module.exports = {
  createIssue,
  getIssues,
  getIssueById,
  updateIssue,
  deleteIssue,
};
