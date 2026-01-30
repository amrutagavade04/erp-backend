const Assignment = require('../models/AssignmentModel');


const createAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.create({
      ...req.body,
      teacherId: req.user.id, // 🔥 TOKEN se
    });

    res.status(201).json({ success: true, assignment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAllAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find()
      .populate("teacherId");  // only populate teacherId

    res.status(200).json({ success: true, assignments });
  } catch (error) {
    console.error("Get All Assignments error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
 const getAssignments = async (req, res) => {
  const assignments = await Assignment.find({ batchNo: req.user.batchNo });

  const result = assignments.map(a => {
    const submitted = a.submissions.find(
      s => s.studentId.toString() === req.user.id
    );

    return {
      _id: a._id,
      title: a.title,
      dueDate: a.dueDate,
      status: submitted ? "COMPLETED" : "PENDING"
    };
  });

  res.json({ assignments: result });
};


 const getAssignmentById = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id)
      .populate("courseId")
      .populate("teacherId");

    if (!assignment) {
      return res.status(404).json({ success: false, message: "Assignment not found" });
    }

    res.status(200).json({ success: true, assignment });
  } catch (error) {
    console.error("Get Assignment by ID error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};


const updateAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findOneAndUpdate(
      { _id: req.params.id, teacherId: req.user.id },
      req.body,
      { new: true }
    );

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    res.json({ success: true, assignment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const deleteAssignment = async (req, res) => {
  try {
    const deleted = await Assignment.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: "Assignment not found" });

    res.status(200).json({ success: true, message: "Assignment deleted" });
  } catch (error) {
    console.error("Delete Assignment error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
const getTeacherAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find({
      teacherId: req.user.id,
    }).sort({ createdAt: -1 });

    res.json({ success: true, assignments });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



submitAssignment = async (req, res) => {
  try {
    const { assignmentId, submissionText } = req.body;

    const assignment = await Assignment.findById(assignmentId);

    // prevent duplicate submission
    const alreadySubmitted = assignment.submissions.some(
      (s) => s.student.toString() === req.user.id
    );

    if (alreadySubmitted) {
      return res.status(400).json({ message: "Already submitted" });
    }

    assignment.submissions.push({
      student: req.user.id,
      submissionText,
      submittedAt: new Date(),
    });

    await assignment.save();

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// TEACHER: assignment ke student-wise submissions
getAssignmentSubmissions = async (req, res) => {
  try {
    console.log("🔥 GET SUBMISSIONS FOR:", req.params.assignmentId);

    const assignment = await Assignment.findById(
      req.params.assignmentId
    ).populate("submissions.student", "name email");

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    res.status(200).json({
      success: true,
      assignment,
    });
  } catch (error) {
    console.error("❌ getAssignmentSubmissions error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



module.exports = {
  createAssignment,
  getAllAssignments,
  getAssignmentById,
  updateAssignment,
  deleteAssignment,
  getTeacherAssignments,
  getAssignments,
  submitAssignment,
  getAssignmentSubmissions
};
