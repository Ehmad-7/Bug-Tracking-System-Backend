const Project = require("../models/Project");
const User = require("../models/User");

const assignTeamMembers = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { teamMembers } = req.body;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const users = await User.find({
      _id: { $in: teamMembers },
      userType: { $in: ["QA", "developer"] },
    });

    if (users.length !== teamMembers.length) {
      return res.status(400).json({ message: "Invalid team members" });
    }

    project.teamMembers = [...new Set([...project.teamMembers, ...teamMembers])];
    await project.save();

    res.status(200).json({ message: "Team members assigned successfully", project });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTeamMembersByProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    const project = await Project.findById(projectId)
      .populate("teamMembers", "name email userType"); // Populate with required fields

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const QAs = project.teamMembers.filter(member => member.userType === "qa");
    const developers = project.teamMembers.filter(member => member.userType === "developer");

    res.status(200).json({ QAs, developers });
  } catch (error) {
    console.error("Error fetching project team:", error);
    res.status(500).json({ message: "Error fetching project team", error: error.message });
  }
};


const removeTeamMember = async (req, res) => {
  try {
    const { projectId, userId } = req.params;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    if (!project.teamMembers.includes(userId)) {
      return res.status(400).json({ message: "User not assigned to this project" });
    }

    project.teamMembers = project.teamMembers.filter(id => id.toString() !== userId);
    await project.save();

    res.status(200).json({ message: "Team member removed", project });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { assignTeamMembers, removeTeamMember, getTeamMembersByProject };
