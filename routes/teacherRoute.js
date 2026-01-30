const express = require("express");
const router = express.Router();
const { auth, teacher } = require("../Middleware/auth");
const teacherController = require("../controllers/teacherController");

router.get("/myLectures", auth, teacherController.getMyLectures);
router.get("/myAssignments", auth, teacherController.getMyAssignments);



module.exports = router;
