const express = require("express");
const router = express.Router();

const {
  addMedicine,
  getAllMedicines,
  updateMedicineStock,
  getLowStockMedicines,
  createPrescription,
  getPrescriptionById,
} = require("../controllers/pharmacyController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// =====================================
// Medicine Routes
// =====================================

// Add Medicine (Admin / Pharmacist)
router.post(
  "/medicines",
  authMiddleware,
  roleMiddleware("admin", "employee"),
  addMedicine
);

// Get All Medicines
router.get(
  "/medicines",
  authMiddleware,
  getAllMedicines
);

// Update Medicine Stock
router.put(
  "/medicines/:id/stock",
  authMiddleware,
  roleMiddleware("admin", "employee"),
  updateMedicineStock
);

// Get Low Stock Medicines
router.get(
  "/medicines/low-stock",
  authMiddleware,
  roleMiddleware("admin", "employee"),
  getLowStockMedicines
);

// =====================================
// Prescription Routes
// =====================================

// Create Prescription
router.post(
  "/prescriptions",
  authMiddleware,
  roleMiddleware("doctor"),
  createPrescription
);

// Get Prescription By ID
router.get(
  "/prescriptions/:id",
  authMiddleware,
  getPrescriptionById
);

module.exports = router;