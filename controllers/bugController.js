const Bug = require("../models/Bug");
const Project = require("../models/Project");

const createBug = async (req, res) => {
  if (req.user.role === "developer") {
    return res.status(403).json({ message: "Developers are not allowed to create bugs." });
  }
  
  try {
    const { title, description, deadline, type, status, project, assignedTo } = req.body;

    if (!title || !type || !status || !project) {
      return res.status(400).json({ message: "Title, type, status, and project are required." });
    }

    if (req.user.role === "qa") {
      const targetProject = await Project.findById(project);
      if (!targetProject || !targetProject.assignedQAs.includes(req.user._id)) {
        return res.status(403).json({ message: "You are not assigned to this project." });
      }
    }

    let screenshotPath;
    if (req.file) {
      screenshotPath = req.file.path;
    }

    const newBug = new Bug({
      title,
      description,
      deadline,
      type,
      status,
      project,
      screenshot: screenshotPath,
      createdBy: req.user._id,
      assignedTo: assignedTo || null,
    });

    const savedBug = await newBug.save();
    res.status(201).json(savedBug);
  } catch (error) {
    console.error("Bug creation failed:", error);
    res.status(500).json({ message: "Failed to create bug", error: error.message });
  }
};

const getAllBugs = async (req, res) => {
  try {
    const bugs = await Bug.find();
    res.status(200).json(bugs);
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve bugs", error: error.message });
  }
};

const getBugById = async (req, res) => {
  try {
    const bug = await Bug.findById(req.params.id);
    if (!bug) return res.status(404).json({ message: "Bug not found" });
    res.status(200).json(bug);
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve bug", error: error.message });
  }
};

const getBugsByProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    let bugs;

    if (req.user.role === "developer") {
      bugs = await Bug.find({
        project: projectId,
        assignedTo: req.user._id,
      }).populate("assignedTo", "name userType");
    } else {
      bugs = await Bug.find({
        project: projectId,
      }).populate("assignedTo", "name userType");
    }
    

    res.status(200).json(bugs);
  } catch (error) {
    console.error("Error fetching bugs:", error);
    res.status(500).json({ message: "Error fetching bugs", error: error.message });
  }
};


const updateBug = async (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user; 
    const bug = await Bug.findById(id);
    if (!bug) return res.status(404).json({ message: "Bug not found" });

    if (user.userType === "developer") {
      if (!req.body.status) {
        return res.status(400).json({ message: "Status is required" });
      }
      bug.status = req.body.status;
    } else {
      Object.assign(bug, req.body);
    }

    await bug.save();
    return res.status(200).json(bug);
  } catch (err) {
    return res.status(500).json({ message: "Update failed", error: err.message });
  }
};


const deleteBug = async (req, res) => {
  if (req.user.role === "developer") {
    return res.status(403).json({ message: "Developers are not authorized to modify bugs." });
  }
  
  try {
    const { id } = req.params;
    const existingBug = await Bug.findById(id);
    if (!existingBug) return res.status(404).json({ message: "Bug not found" });

    if (req.user.role === "qa") {
      const targetProject = await Project.findById(existingBug.project._id);
      if (!targetProject || !targetProject.assignedQAs.includes(req.user._id)) {
        return res.status(403).json({ message: "You are not authorized to delete this bug" });
      }
    }

    await Bug.findByIdAndDelete(id);
    res.status(200).json({ message: "Bug deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting bug", error: error.message });
  }
};

module.exports = {
  createBug,
  getAllBugs,
  getBugById,
  updateBug,
  deleteBug,
  getBugsByProject,
};
