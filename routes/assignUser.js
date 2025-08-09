const express = require("express");
const router = express.Router();
const assignUserController = require("../controllers/assignUserController");
const verifyJWT = require("../middlewares/verifyJWT");
const verifyUserType = require("../middlewares/verifyUserType");

router.post(
  "/:projectId/team-members",
  verifyJWT,
  verifyUserType("manager"),
  assignUserController.assignTeamMembers
);

router.get(
  "/project/:projectId",
  verifyJWT,
  verifyUserType("superadmin", "qa", "manager","developer"),
  assignUserController.getTeamMembersByProject
);

router.delete(
  "/:projectId/team-members/:userId",
  verifyJWT,
  verifyUserType("manager"),
  assignUserController.removeTeamMember
);

module.exports = router;
