const express = require("express");
const StudentController = require("../controllers/studentController");
const { auth, admin } = require("../Middleware/auth");
const upload = require("../Middleware/multer");
const { teacher } = require("../Middleware/auth");
const Student = require('../models/studentModel')

console.log("user routes file loaded");

const router = express.Router();

// Public register & login
router.post("/register", upload.single("userImage"), StudentController.register);
router.post("/login", StudentController.login);
router.get("/allUsers", auth, StudentController.getAllUsers);
router.get('/getStudentinfo', auth, StudentController.getUserInfo);
router.put(
  "/photo",
  auth,                        // must be logged in
  upload.single("userImage"),  // multer middleware
  StudentController.updatePhoto
);
router.get("/byBatch/:batchNo", auth, teacher, async (req, res) => {
  const students = await Student.find({ batchNo: req.params.batchNo });
  res.json({ success: true, students });
});

module.exports = router;
