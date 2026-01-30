const Lecture = require("../models/lectureModel");

// Create a new lecture
exports.createLecture = async (req, res) => {
  try {
    console.log("BODY 👉", req.body);
    console.log("FILE 👉", req.file);

    const { title, batchNo, date } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Video file is required",
      });
    }

    const lecture = await Lecture.create({
      title,
      batchNo,
      date,
      recordingUrl: `/uploads/${req.file.filename}`,
      teacherId: req.user.id,
    });

    res.status(201).json({
      success: true,
      lecture,
    });
  } catch (error) {
    console.error("Create Lecture Error ❌", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getLectures = async (req, res) => {
  try {
    const lectures = await Lecture.find().sort({ createdAt: -1 });
    res.json({ success: true, lectures });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
// Get all lectures
exports.getAllLectures = async (req, res) => {
  try {
    const lectures = await Lecture.find().sort({ date: -1 });
    res.status(200).json({ success: true, lectures });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get a single lecture by ID
exports.getLectureById = async (req, res) => {
  try {
    const lecture = await Lecture.findById(req.params.id);
    if (!lecture) return res.status(404).json({ success: false, message: "Lecture not found" });
    res.status(200).json({ success: true, lecture });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update a lecture
exports.updateLecture = async (req, res) => {
  try {
    const lecture = await Lecture.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!lecture) return res.status(404).json({ success: false, message: "Lecture not found" });
    res.status(200).json({ success: true, lecture });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete a lecture
exports.deleteLecture = async (req, res) => {
  try {
    const deleted = await Lecture.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: "Lecture not found" });
    res.status(200).json({ success: true, message: "Lecture deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
