const express = require("express");
const router = express.Router();
const refreshTokenController = require("../middlewares/refreshTokenController");

router.get("/", refreshTokenController.handleRefreshToken);

module.exports = router;
