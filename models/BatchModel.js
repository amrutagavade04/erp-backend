const mongoose = require("mongoose");

const batchSchema = new mongoose.Schema(
  {
    batchNo: {
      type: String,
      required: true,
      unique: true
    },
    description: String,
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Batch", batchSchema);
