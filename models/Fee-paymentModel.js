const mongoose = require("mongoose");

const feeSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  totalAmount: { type: Number, required: true },      // Full fee
  paidAmount: { type: Number, default: 0 },
  dueAmount: { type: Number, default: 0 },
  paymentDate: Date,
  paymentMethod: { type: String, enum: ["Cash", "Card", "Online"] },
  receiptUrl: String,
}, { timestamps: true });

module.exports = mongoose.model("Fee", feeSchema);
