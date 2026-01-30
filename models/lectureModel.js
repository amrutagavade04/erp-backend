const mongoose = require("mongoose");

const lectureSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  batchNo: {
    type: String,
    required: true
  },
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",    // or "Teacher" if you use a separate Teacher model
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  recordingUrl: {         // URL to the recorded lecture
    type: String,
    required: true
  },
  materials: [
    {
      filename: String,
      url: String
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Lecture", lectureSchema);
