const mongoose = require("mongoose");

const bugSchema = new mongoose.Schema({
  title: String,
  description: String,
  deadline: Date,
  type: { type: String, enum: ["bug", "feature"] },
  status: {
    type: String,
    enum: ["new", "started", "resolved", "completed"],
    default: "new",
  },
  project: { type: mongoose.Schema.Types.ObjectId, ref: "Project" },
  assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  screenshot: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

module.exports = mongoose.model("Bug", bugSchema);
