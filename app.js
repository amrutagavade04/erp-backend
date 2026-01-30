const express = require('express')
require('dotenv').config()
const connectDB = require('./config/db')
const studentRoute = require('./routes/studentRoute');
const assignmentRoutes = require('./routes/assignmentRoute')
const attendenceRoute = require('./routes/attendenceRoute')
const lectureRoute = require('./routes/lectureRoute')
const teacherRoutes = require("./routes/teacherRoute");
const batchRoute = require("./routes/batchRoute")

// Add below other routes



const path = require('path')
const cors = require('cors')
connectDB();
const app = express()
const port = process.env.PORT || 7000






app.use(express.json())
app.use(cors())


// app.get('/', (req, res) => res.send("hello world"))

app.use('/api/students',studentRoute)
app.use('/api/assignments', assignmentRoutes);
app.use("/api/attendance", attendenceRoute);

app.use('/api/lecture', lectureRoute);
app.use("/api/batches", batchRoute);

// Add below other routes
app.use("/api/teacher", teacherRoutes);
app.use("/uploads", express.static("uploads"));

app.use((err, req, res, next) => {
  console.error("🔥 SERVER ERROR:", err);
  res.status(500).json({ message: err.message });
});



app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.listen(port,()=>{
    console.log(`we are running at ${port}👍!`)
})