const express = require("express");
const router = express.Router();

const {
  generateBill,
  getBillById,
  getPatientBills,
  createPaymentOrder,
  verifyPayment,
  updateBillStatus,
} = require("../controllers/billingController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// =====================================
// Billing Routes
// =====================================

// Generate Bill (Admin)
router.post(
  "/generate",
  authMiddleware,
  roleMiddleware("admin"),
  generateBill
);

// Get Bill By ID
router.get(
  "/:billId",
  authMiddleware,
  getBillById
);

// Get Logged-in Patient Bills
router.get(
  "/patient/my-bills",
  authMiddleware,
  roleMiddleware("patient"),
  getPatientBills
);

// =====================================
// Razorpay Payment Routes
// =====================================

// Create Razorpay Order
router.post(
  "/create-order",
  authMiddleware,
  createPaymentOrder
);

// Verify Razorpay Payment
router.post(
  "/verify",
  authMiddleware,
  verifyPayment
);

// =====================================
// Admin Route
// =====================================

// Update Bill Status
router.put(
  "/:billId/status",
  
  authMiddleware,
  roleMiddleware("admin"),
  updateBillStatus
);

module.exports = router;