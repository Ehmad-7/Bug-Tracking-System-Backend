const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const verifyJWT = require("../middlewares/verifyJWT");
const verifyUserType = require("../middlewares/verifyUserType");


router.get("/", verifyJWT, verifyUserType("superadmin","manager"), userController.getAllUsers);
router.get("/:id", verifyJWT, verifyUserType("superadmin"), userController.getUserById);

router.put("/:id", verifyJWT, verifyUserType("superadmin","manager"), userController.updateUser);
router.delete("/:id", verifyJWT, verifyUserType("superadmin","manager"), userController.deleteUser);

module.exports = router;
