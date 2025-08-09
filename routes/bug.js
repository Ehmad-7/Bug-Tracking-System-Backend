const express = require("express");
const router = express.Router();
const multer = require("../shared/uploadFile");
const verifyJWT = require("../middlewares/verifyJWT");
const verifyUserType = require("../middlewares/verifyUserType");
const {
  createBug,
  getAllBugs,
  getBugById,
  updateBug,
  deleteBug,
  getBugsByProject,
} = require("../controllers/bugController");


router.post("/", verifyJWT,verifyUserType("qa", "superadmin"), multer.single("screenshot"), createBug);
router.get("/:projectId", verifyJWT,verifyUserType("qa", "superadmin","developer"), getBugsByProject);
router.get("/", verifyJWT,verifyUserType("qa", "superadmin"), getAllBugs);
router.get("/:id", verifyJWT,verifyUserType("qa", "superadmin"), getBugById);

router.put("/:id", verifyJWT,verifyUserType("qa", "superadmin","developer"), multer.single("screenshot"), updateBug);
router.delete("/:id",verifyJWT,verifyUserType("qa", "superadmin"),  deleteBug);

module.exports = router;


