const express = require("express");
const router = express.Router();

const {
  bookAppointment,
  cancelAppointment,
  rescheduleAppointment,
  updateAppointmentStatus,
  getAppointmentById,
} = require("../controllers/appointmentController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// =====================================
// Patient Routes
// =====================================

// Book Appointment
router.post(
  "/",
  authMiddleware,
  roleMiddleware("patient"),
  bookAppointment
);

// Cancel Appointment
router.put(
  "/:id/cancel",
  authMiddleware,
  roleMiddleware("patient"),
  cancelAppointment
);

// Reschedule Appointment
router.put(
  "/:id/reschedule",
  authMiddleware,
  roleMiddleware("patient"),
  rescheduleAppointment
);

// =====================================
// Doctor/Admin Routes
// =====================================

// Update Appointment Status
router.put(
  "/:id/status",
  authMiddleware,
  roleMiddleware("doctor", "admin"),
  updateAppointmentStatus
);

// =====================================
// Shared Routes
// =====================================

// Get Appointment By ID
router.get(
  "/:id",
  authMiddleware,
  getAppointmentById
);

module.exports = router;