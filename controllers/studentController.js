const User = require('../models/studentModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const Student = require("../models/studentModel"); // REQUIRED


BASEURL = 'http://localhost:7000/uploads/'

const register = async (req, res) => {
  console.log("REQ BODY 👉", req.body);

 const { name, email, password, contactNumber, address, batchNo } = req.body;


  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).send({ msg: "Email already registered" });

    const newUser = await User.create({
      name,
      email,
      password,        // plain text — *pre-save hook will encrypt*
      contactNumber,
      address,
      batchNo,
      payimagePath: req.file ? req.file.filename : null,
    });

    res.status(201).send({
      msg: "Registered successfully",
      success: true,
      user: newUser,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({ msg: "Server error", success: false });
  }
};



const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const loggedUser = await User.findOne({ email });
    if (!loggedUser) {
      return res.status(400).send({ msg: "User Not found", success: false });
    }

    console.log("Plain:", password, "| Hash:", loggedUser.password);

    const isMatch = await bcrypt.compare(password, loggedUser.password);
    console.log(isMatch, "ismatch")
    if (!isMatch) {
      return res.status(400).send({ msg: "Password incorrect", success: false });
    }

    const payload = {
  id: loggedUser._id,
  name: loggedUser.name,
  role: loggedUser.role
};

const token = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: "1d" });


    

    return res.status(200).send({ msg: "Logged in successfully", success: true, token });
  } catch (error) {
    console.error("Login route error:", error);
    return res.status(500).send({ msg: "Server Error", success: false });
  }
};

// GET all users (admin only)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password"); // no password
    res.status(200).json({ success: true, users });
  } catch (error) {
    console.error("Get All Users error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};




const getUserInfo = async (req, res) => {
  console.log(req.user, "In controller")

  try {
    // find user by ID and exclude the password
    const loggedUser = await User.findById(req.user.id).select("-password")

    // if you have an image, prepend BASEURL
    if (loggedUser && loggedUser.imagePath) {
      loggedUser.imagePath = BASEURL + loggedUser.imagePath
    }

    console.log('_____________', loggedUser)

    res.status(200).send({
      user: loggedUser,
      success: true
    })
  } catch (error) {
    console.error("GetUserInfo Error:", error)
    res.status(500).send({ msg: "Server Error", success: false })
  }
}

const getStudentsByBatch = async (req, res) => {
  try {
    const { batchNo } = req.params;
    const students = await Student.find({ batchNo });
    res.status(200).json({ success:true, students });
  } catch (error) {
    console.error("Get Students by Batch error:", error);
    res.status(500).json({ success:false, message:error.message });
  }
};


const updatePhoto = async (req, res) => {
  try {
    const userId = req.user.id;

    if (!req.file) {
      return res.status(400).send({
        success: false,
        msg: "No file uploaded"
      });
    }

    // get uploaded filename
    const imagePath = req.file.filename;

    // update user image path in DB
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { imagePath },
      { new: true }
    ).select("-password");

    // prepend BASEURL
    const fullPath = BASEURL + imagePath;

    res.status(200).send({
      success: true,
      msg: "Profile photo updated",
      user: { ...updatedUser.toObject(), imagePath: fullPath }
    });
  } catch (error) {
    console.error("Update Photo Error:", error);
    res.status(500).send({ success: false, msg: "Server error" });
  }
};
module.exports = {register, login, getAllUsers, getUserInfo, updatePhoto, getStudentsByBatch}