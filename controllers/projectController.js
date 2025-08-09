const Project = require("../models/Project");

const createProject = async (req, res) => {
  const userType = req.user.userType;
  const userId = req.user.id;

  if (userType !== "superadmin" && userType !== "manager") {
    return res.status(403).json({ message: "Access denied" });
  }

  try {
    const { name, description, startDate, endDate, manager, teamMembers } =
      req.body;

    const assignedManager = userType === "manager" ? userId : manager;

    const newProject = new Project({
      name,
      description,
      startDate,
      endDate,
      manager: assignedManager,
      teamMembers,
    });

    await newProject.save();
    res.status(201).json(newProject);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getProjects = async (req, res) => {
  try {
    const { userType, id } = req.user;

    let projects;

    if (userType === "manager") {
      projects = await Project.find({ manager: id })
        .populate("manager", "name email userType")
        .populate("teamMembers", "name email userType");
    } else {
      projects = await Project.find()
        .populate("manager", "name email userType")
        .populate("teamMembers", "name email userType");
    }

    res.status(200).json(projects);
  } catch (err) {
    console.error("Error fetching projects:", err);
    res.status(500).json({ message: "Server Error" });
  }
};


const updateProject = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await Project.findById(id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    if (
      req.user.userType === "manager" &&
      project.manager.toString() !== req.user.id.toString()
    ) {
      return res
        .status(403)
        .json({ message: "You are not authorized to update this project" });
    }

    const updatedProject = await Project.findByIdAndUpdate(id, req.body, {
      new: true,
    }).populate("manager","name email userType")
    .populate("teamMembers", "name email userType");

    res.status(200).json({
      message: "Project updated successfully",
      project: updatedProject,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await Project.findById(id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    if (
      req.user.userType === "manager" &&
      project.manager.toString() !== req.user.id.toString()
    ) {
      return res
        .status(403)
        .json({ message: "You are not authorized to delete this project" });
    }

    await project.deleteOne();
    res.status(200).json({ message: "Project deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProject,
  getProjects,
  updateProject,
  deleteProject,
};
