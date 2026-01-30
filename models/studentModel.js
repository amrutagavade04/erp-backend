const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    contactNumber: Number,
    address: String,
    payimagePath: String,
    batchNo: { type: String, required: true },
    role: {
      type: String,
      enum: ["Student", "Admin", "Teacher"],
      default: "Student",
    },
  },
  { timestamps: true }
);

/* 🔐 PASSWORD HASHING — SAFE & CORRECT */
studentSchema.pre("save", async function () {
  // IMPORTANT: arrow function ❌ NOT allowed here
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

module.exports = mongoose.model("Student", studentSchema);
