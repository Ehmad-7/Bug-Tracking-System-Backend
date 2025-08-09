const express=require('express');
const router=express.Router();
const projectController=require('../controllers/projectController');
const verifyJWT=require('../middlewares/verifyJWT');
const verifyUserType=require('../middlewares/verifyUserType');

router.post('/',verifyJWT,verifyUserType('superadmin','manager'),projectController.createProject);
router.get("/", verifyJWT, projectController.getProjects);
router.put("/:id", verifyJWT, verifyUserType('superadmin','manager'), projectController.updateProject);
router.delete("/:id", verifyJWT, verifyUserType('superadmin','manager'), projectController.deleteProject);

module.exports=router;
