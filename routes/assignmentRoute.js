const express = require("express")
const assignmentController = require("../controllers/assignmentController")
const { auth, teacher } = require("../Middleware/auth")
const { getAssignments } = require('../controllers/assignmentController'); 

const router = express.Router()


router.post("/create", auth, teacher, assignmentController.createAssignment)


router.get("/get", auth, assignmentController.getAllAssignments)

router.get(
  "/my-assignments",
  auth,
  teacher,
  assignmentController.getTeacherAssignments
);


router.get("/get/:id", auth, assignmentController.getAssignmentById)

//  Only teachers/Admins can update an assignment
router.put("/:id", auth, teacher, assignmentController.updateAssignment)

//  Only teachers/Admins can delete an assignment
router.delete("/:id", auth, teacher, assignmentController.deleteAssignment)



router.post("/submit", auth, assignmentController.submitAssignment);

router.get(
  "/submissions/:assignmentId",
  auth,
  teacher,
  assignmentController.getAssignmentSubmissions
);



module.exports = router
