
const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema(
  {
    issueKey: {
      type: String,
      unique: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    reproductionSteps: {
      type: String,
      default: "",
    },

    expectedResult: {
      type: String,
      default: "",
    },

    actualResult: {
      type: String,
      default: "",
    },

    severity: {
      type: String,
      enum: ["Critical", "High", "Medium", "Low"],
      required: true,
    },

    priority: {
      type: String,
      enum: ["Urgent", "High", "Medium", "Low"],
      required: true,
    },

    status: {
      type: String,
      enum: ["Open", "In Progress", "Under Review", "Resolved", "Reopened"],
      default: "Open",
    },

    environment: {
      type: String,
      default: "",
    },

    assignee: {
      type: String,
      default: "",
    },

    affectedUserImpact: {
      type: String,
      default: "",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Issue", issueSchema);
