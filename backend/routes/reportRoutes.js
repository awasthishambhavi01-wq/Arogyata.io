const express = require("express");
const router = express.Router();

const {
  getPatientMedicalHistory,
  getDoctorReport,
  getDepartmentReport,
  getRevenueReport,
  getAppointmentReport,
  getLabReportStatistics,
  getHospitalDashboardReport,
} = require("../controllers/reportController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// =====================================
// All Reports (Admin Only)
// =====================================

// Hospital Dashboard Report
router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("admin"),
  getHospitalDashboardReport
);

// Revenue Report
router.get(
  "/revenue",
  authMiddleware,
  roleMiddleware("admin"),
  getRevenueReport
);

// Doctor Report
router.get(
  "/doctors",
  authMiddleware,
  roleMiddleware("admin"),
  getDoctorReport
);

// Department Report
router.get(
  "/departments",
  authMiddleware,
  roleMiddleware("admin"),
  getDepartmentReport
);

// Appointment Report
router.get(
  "/appointments",
  authMiddleware,
  roleMiddleware("admin"),
  getAppointmentReport
);

// Lab Report Statistics
router.get(
  "/lab-reports",
  authMiddleware,
  roleMiddleware("admin"),
  getLabReportStatistics
);

// Complete Patient Medical History
router.get(
  "/patient-history/:patientId",
  authMiddleware,
  roleMiddleware("admin", "doctor"),
  getPatientMedicalHistory
);

module.exports = router;