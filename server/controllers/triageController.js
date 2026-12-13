const Issue = require("../models/Issue");

// Calculate Smart Triage score for an issue
const calculateTriageScore = (issue) => {
  let severityScore = 0;
  let priorityScore = 0;
  let environmentScore = 0;
  let impactScore = 0;
  let reopenedScore = 0;

  // Severity score (maximum 40)
  const severityScores = {
    Critical: 40,
    High: 30,
    Medium: 20,
    Low: 10,
  };

  severityScore = severityScores[issue.severity] || 0;

  // Priority score (maximum 25)
  const priorityScores = {
    Urgent: 25,
    High: 20,
    Medium: 12,
    Low: 5,
  };

  priorityScore = priorityScores[issue.priority] || 0;

  // Environment score (maximum 15)
  const environment = (issue.environment || "").toLowerCase();

  if (environment.includes("production")) {
    environmentScore = 15;
  } else if (environment.includes("staging")) {
    environmentScore = 10;
  } else if (environment.includes("development")) {
    environmentScore = 5;
  }

  // Affected-user impact score (maximum 15)
  const impact = (issue.affectedUserImpact || "").toLowerCase();

  if (
    impact.includes("all users") ||
    impact.includes("everyone") ||
    impact.includes("critical")
  ) {
    impactScore = 15;
  } else if (
    impact.includes("many users") ||
    impact.includes("major")
  ) {
    impactScore = 10;
  } else if (
    impact.includes("some users") ||
    impact.includes("moderate")
  ) {
    impactScore = 5;
  } else if (
    impact.includes("few users") ||
    impact.includes("minor")
  ) {
    impactScore = 2;
  }

  // Reopened score (maximum 5)
  if (issue.status === "Reopened") {
    reopenedScore = 5;
  }

  // Total score (maximum 100)
  const totalScore =
    severityScore +
    priorityScore +
    environmentScore +
    impactScore +
    reopenedScore;

  // Triage category
  let triageLevel = "Low";

  if (totalScore >= 80) {
    triageLevel = "Critical";
  } else if (totalScore >= 60) {
    triageLevel = "High";
  } else if (totalScore >= 35) {
    triageLevel = "Medium";
  }

  return {
    totalScore,
    triageLevel,
    breakdown: {
      severityScore,
      priorityScore,
      environmentScore,
      impactScore,
      reopenedScore,
    },
  };
};

// Get Smart Triage result for an issue
const getIssueTriage = async (req, res) => {
  try {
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

    const triage = calculateTriageScore(issue);

    return res.status(200).json({
      success: true,
      issueKey: issue.issueKey,
      triage,
    });
  } catch (error) {
    console.error("Smart Triage error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error while calculating Smart Triage.",
    });
  }
};

module.exports = {
  getIssueTriage,
};