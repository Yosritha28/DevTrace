
const Comment = require("../models/Comment");
const Issue = require("../models/Issue");
const Activity = require("../models/Activity");

// Add a comment to an issue
const addComment = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: "Comment text is required.",
      });
    }

    // Verify issue ownership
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

    // Create comment
    const comment = await Comment.create({
      issue: issue._id,
      user: req.user.id,
      text: text.trim(),
    });

    // Record activity
    await Activity.create({
      issue: issue._id,
      user: req.user.id,
      action: "comment_added",
      description: `A comment was added to ${issue.issueKey}.`,
    });

    return res.status(201).json({
      success: true,
      message: "Comment added successfully.",
      comment,
    });
  } catch (error) {
    console.error("Add comment error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error while adding comment.",
    });
  }
};

// Get comments for an issue
const getComments = async (req, res) => {
  try {
    // Verify issue ownership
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

    const comments = await Comment.find({
      issue: issue._id,
    })
      .populate("user", "name email avatar")
      .sort({ createdAt: 1 });

    return res.status(200).json({
      success: true,
      count: comments.length,
      comments,
    });
  } catch (error) {
    console.error("Get comments error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching comments.",
    });
  }
};

module.exports = {
  addComment,
  getComments,
};
