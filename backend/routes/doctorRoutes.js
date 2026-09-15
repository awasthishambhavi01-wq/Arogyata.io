const express = require("express");
const router = express.Router();

const {
  createDoctorProfile,
  getAllDoctors,
  getDoctorProfile,
  updateDoctorAvailability,
  getDoctorAppointments,
  getDoctorPatients,
} = require("../controllers/doctorController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// =====================================
// Public Routes
// =====================================

// Get All Doctors (Patients can view available doctors)
router.get("/", getAllDoctors);

// =====================================
// Protected Routes (Doctor Only)
// =====================================

// Create Doctor Profile
router.post(
  "/profile",
  authMiddleware,
  roleMiddleware("doctor"),
  createDoctorProfile
);

// Get Logged-in Doctor Profile
router.get(
  "/profile",
  authMiddleware,
  roleMiddleware("doctor"),
  getDoctorProfile
);

// Update Availability
router.put(
  "/availability",
  authMiddleware,
  roleMiddleware("doctor"),
  updateDoctorAvailability
);

// Get Doctor Appointments
router.get(
  "/appointments",
  authMiddleware,
  roleMiddleware("doctor"),
  getDoctorAppointments
);

// Get Doctor Patients
router.get(
  "/patients",
  authMiddleware,
  roleMiddleware("doctor"),
  getDoctorPatients
);

module.exports = router;