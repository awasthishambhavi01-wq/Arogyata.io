const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
dotenv.config();

const app=express();// express app creation
app.use(express.json());
app.use(cors());
app.use('/uploads', express.static('uploads'));//for pdf file access
connectDB(); // MongoDB connection

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);
const patientRoutes = require("./routes/patientRoutes");
app.use("/api/patient", patientRoutes);
const doctorRoutes = require("./routes/doctorRoutes");
app.use("/api/doctor", doctorRoutes);
const appointmentRoutes = require("./routes/appointmentRoutes");
app.use("/api/appointments", appointmentRoutes);
const pharmacyRoutes = require("./routes/pharmacyRoutes");
app.use("/api/pharmacy", pharmacyRoutes);
const labRoutes = require("./routes/labRoutes");
app.use("/api/lab", labRoutes);
const billingRoutes = require("./routes/billingRoutes");
app.use("/api/billing", billingRoutes);
const adminRoutes = require("./routes/adminRoutes");
app.use("/api/admin", adminRoutes);
const reportRoutes = require("./routes/reportRoutes");
app.use("/api/reports", reportRoutes);
const notificationRoutes = require("./routes/notificationRoutes");
app.use("/api/notifications", notificationRoutes);




















app.get('/', (req, res) => {     // ROUTE CREATION
  res.send('Server is running');
});
const PORT = process.env.PORT;
app.listen(PORT,() => {
    console.log(`Server is running on port ${PORT}`);
})

