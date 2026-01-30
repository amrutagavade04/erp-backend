const jwt = require("jsonwebtoken")
require("dotenv").config()

function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1]
  if (!token) return res.status(401).send({ msg: "Token missing" })

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY)
    req.user = decoded
    next()
  } catch {
    res.status(403).send({ msg: "Invalid token" })
  }
}

function teacher(req, res, next) {
  if (req.user.role === "Teacher") {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: "Only teacher can perform this action",
    });
  }
}



function admin(req, res, next) {
  if (req.user.role === "Admin") {
    next()
  } else {
    res.status(403).send({ msg: "Access denied — admin only" })
  }
}

module.exports = { auth, teacher, admin }
