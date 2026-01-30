const Attendance = require("../models/AttendanceModel");
const Student = require("../models/studentModel");

console.log("✅ Attendance Controller Loaded");

exports.markAttendance = async (req, res) => {
  console.log("🔥 MARK ATTENDANCE API HIT 🔥");
  console.log("BODY:", req.body);

  try {
    const { batchNo, date, records } = req.body;

    if (!batchNo || !date || !records?.length) {
      return res.status(400).json({ message: "Invalid data" });
    }

    const docs = [];

    for (const r of records) {
      const student = await Student.findById(r.studentId);
      if (!student) continue;

      docs.push({
        studentId: student._id,
        studentName: student.name,
        batchNo,
        date,
        status: r.status,
      });
    }

    const saved = await Attendance.insertMany(docs);
    console.log("✅ SAVED:", saved.length);



    console.log("✅ ATTENDANCE SAVED COUNT:", saved.length);
    console.log("✅ FIRST RECORD:", saved[0]);


    res.status(201).json({ success: true, saved });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};


// Get attendance for a specific student
exports.getAttendanceByStudent = async (req, res) => {
  try {
    const studentId = req.user.id; // token se id

    const records = await Attendance.find({ studentId })
      .sort({ date: -1 });

    res.status(200).json({
      success: true,
      records
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// Get attendance for a batch on a specific date
exports.getAttendanceByBatch = async (req, res) => {
  try {
    const { batchNo, date } = req.params;

    if (!date) {
      return res.status(400).json({
        success: false,
        message: "Date param is required",
      });
    }

    const targetDate = new Date(date);

    const records = await Attendance.find({
      batchNo,
      date: {
        $gte: new Date(targetDate.setHours(0, 0, 0, 0)),
        $lte: new Date(targetDate.setHours(23, 59, 59, 999)),
      },
    });

    res.status(200).json({ success: true, records });

  } catch (error) {
    console.error("Get batch attendance error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ STUDENT: View own attendance

exports.getMyAttendance = async (req, res) => {
  try {
    console.log("USER FROM TOKEN 👉", req.user);

    const records = await Attendance.find({
      studentId: req.user.id,
    }).sort({ date: -1 });

    res.status(200).json({
      success: true,
      records,
    });
  } catch (error) {
    console.error("getMyAttendance error:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};


