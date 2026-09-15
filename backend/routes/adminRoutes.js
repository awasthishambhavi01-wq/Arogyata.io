const express = require("express");
const router = express.Router();

const {
  getDashboardStats,
  getAllPatients,
  getPatientById,
  deletePatient,
  getAllDoctors,
  getDoctorById,
  getAllEmployees,
  getEmployeeById,
} = require("../controllers/adminController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// =====================================
// Dashboard
// =====================================

router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("admin"),
  getDashboardStats
);

// =====================================
// Patient Management
// =====================================

router.get(
  "/patients",
  authMiddleware,
  roleMiddleware("admin"),
  getAllPatients
);

router.get(
  "/patients/:patientId",
  authMiddleware,
  roleMiddleware("admin"),
  getPatientById
);

router.delete(
  "/patients/:patientId",
  authMiddleware,
  roleMiddleware("admin"),
  deletePatient
);

// =====================================
// Doctor Management
// =====================================

router.get(
  "/doctors",
  authMiddleware,
  roleMiddleware("admin"),
  getAllDoctors
);

router.get(
  "/doctors/:doctorId",
  authMiddleware,
  roleMiddleware("admin"),
  getDoctorById
);

// =====================================
// Employee Management
// =====================================

router.get(
  "/employees",
  authMiddleware,
  roleMiddleware("admin"),
  getAllEmployees
);

router.get(
  "/employees/:employeeId",
  authMiddleware,
  roleMiddleware("admin"),
  getEmployeeById
);

module.exports = router;