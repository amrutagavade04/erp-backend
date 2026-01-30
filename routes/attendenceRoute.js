const express = require("express");
const attendanceController = require("../controllers/attendenceController");
const { auth, teacher } = require("../Middleware/auth");

const router = express.Router();

// ✅ STUDENT: view own attendance
router.get("/my", auth, attendanceController.getMyAttendance);

// ✅ TEACHER: mark attendance
router.post("/mark", auth, teacher, attendanceController.markAttendance);




// STUDENT → apni attendance
router.get(
  "/student/:studentId",
  auth,
  attendanceController.getAttendanceByStudent
);

// TEACHER → batch/date wise
router.get(
  "/batch/:batchNo/:date",
  auth,
  attendanceController.getAttendanceByBatch
);

module.exports = router;



