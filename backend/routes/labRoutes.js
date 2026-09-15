const express = require("express");
const router = express.Router();

const {
  requestLabTest,
  uploadLabReport,
  getLabReportsByPatient,
  getPendingLabTests,
} = require("../controllers/labController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const upload = require("../middleware/upload");

// =====================================
// Doctor Routes
// =====================================

// Request Lab Test
router.post(
  "/",
  authMiddleware,
  roleMiddleware("doctor"),
  requestLabTest
);

// =====================================
// Lab Staff Routes
// =====================================

// Upload Lab Report (PDF)
router.put(
  "/:id/upload",
  authMiddleware,
  roleMiddleware("employee"),
  upload.single("report"),
  uploadLabReport
);

// Get Pending Lab Tests
router.get(
  "/pending",
  authMiddleware,
  roleMiddleware("employee", "admin"),
  getPendingLabTests
);

// =====================================
// Shared Routes
// =====================================

// Get Lab Reports of a Patient
router.get(
  "/patient/:patientId",
  authMiddleware,
  getLabReportsByPatient
);

module.exports = router;