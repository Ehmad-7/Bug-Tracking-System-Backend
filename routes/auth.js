const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const verifyJWT = require("../middlewares/verifyJWT");
const verifyCreatePermission = require("../middlewares/verifyCreatePermission");

router.post("/register",verifyJWT,verifyCreatePermission,authController.handleNewUser);
router.post("/login", authController.handleLogin);

module.exports = router;
