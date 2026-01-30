const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true,
  },
  submissionText: String,
  submittedAt: {
    type: Date,
    default: Date.now,
  },
});

const assignmentSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    batchNo: String,
    dueDate: Date,

    teacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
    },

    submissions: [submissionSchema], // ⭐ MUST EXIST
  },
  { timestamps: true }
);

module.exports = mongoose.model("Assignment", assignmentSchema);
