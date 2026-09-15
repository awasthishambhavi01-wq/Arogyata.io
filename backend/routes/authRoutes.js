const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getMe,
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

// =====================================
// Public Routes
// =====================================

// Register User
router.post("/register", registerUser);

// Login User
router.post("/login", loginUser);

// =====================================
// Protected Routes
// =====================================

// Get Logged-in User Details
router.get("/me", authMiddleware, getMe);

module.exports = router;