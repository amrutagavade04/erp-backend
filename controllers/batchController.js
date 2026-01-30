const Batch = require("../models/BatchModel");
const Student = require("../models/studentModel");

// CREATE batch
exports.createBatch = async (req, res) => {
  try {
    const { batchNo, description } = req.body;

    const exists = await Batch.findOne({ batchNo });
    if (exists) {
      return res.status(400).json({ message: "Batch already exists" });
    }

    const batch = await Batch.create({
      batchNo,
      description,
      createdBy: req.user.id,
    });

    res.status(201).json({ success: true, batch });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET all batches
exports.getAllBatches = async (req, res) => {
  try {
    const batches = await Batch.find().sort({ createdAt: -1 });
    res.json({ success: true, batches });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET students of batch
exports.getBatchStudents = async (req, res) => {
  try {
    const students = await Student.find({
      batchNo: req.params.batchNo,
    }).select("-password");

    res.json({ success: true, students });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE batch
exports.deleteBatch = async (req, res) => {
  try {
    await Batch.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Batch deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
