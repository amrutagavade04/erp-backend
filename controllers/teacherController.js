const Lecture = require("../models/lectureModel");
const Assignment = require("../models/AssignmentModel");

// GET lectures created by logged in teacher
const getMyLectures = async (req, res) => {
  try {
    const lectures = await Lecture.find({ teacherId: req.user.id });
    res.status(200).json({ success: true, lectures });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET assignments created by logged in teacher
const getMyAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find({ teacherId: req.user.id });
    res.status(200).json({ success: true, assignments });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};


module.exports = {
  getMyLectures,
  getMyAssignments
};
