const express = require("express");
const lectureController = require("../controllers/lectureController");
const { auth, teacher } = require("../Middleware/auth");
const upload = require("../Middleware/multer"); // ✅ IMPORT MULTER

const router = express.Router();

// ✅ FIXED ROUTE (multer added)
router.post(
  "/create",
  auth,
  teacher,
  upload.single("video"), // 🔥 MUST MATCH frontend field name
  lectureController.createLecture
);

router.get("/get", auth, lectureController.getLectures);

// Get single lecture by ID
router.get("/getlec/:id", auth, lectureController.getLectureById);

// Update lecture
router.put("/:id", auth, teacher, lectureController.updateLecture);

// Delete lecture
router.delete("/:id", auth, teacher, lectureController.deleteLecture);

module.exports = router;
