const express = require("express");
const router = express.Router();

const {
  createPatientProfile,
  getPatientProfile,
  updatePatientProfile,
  getPatientAppointments,
  getPatientMedicalRecords,
  getPatientLabReports,
  getPatientBills,
} = require("../controllers/patientController");

const authMiddleware = require("../middleware/authMiddleware");

// =====================================
// Patient Profile
// =====================================

// Create Patient Profile
router.post("/profile", authMiddleware, createPatientProfile);

// Get Patient Profile
router.get("/profile", authMiddleware, getPatientProfile);

// Update Patient Profile
router.put("/profile", authMiddleware, updatePatientProfile);

// =====================================
// Patient Appointments
// =====================================

// Get All Appointments
router.get(
  "/appointments",
  authMiddleware,
  getPatientAppointments
);

// =====================================
// Medical Records
// =====================================

// Get Medical Records
router.get(
  "/medical-records",
  authMiddleware,
  getPatientMedicalRecords
);

// =====================================
// Lab Reports
// =====================================

// Get Lab Reports
router.get(
  "/lab-reports",
  authMiddleware,
  getPatientLabReports
);

// =====================================
// Bills
// =====================================

// Get Bills
router.get(
  "/bills",
  authMiddleware,
  getPatientBills
);

module.exports = router;