const express = require("express");
const router = express.Router();

const {
  createNotification,
  getUserNotifications,
  getUnreadNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  deleteAllNotifications,
} = require("../controllers/notifiController");

const authMiddleware = require("../middleware/authMiddleware");

// =====================================
// Notification Routes
// =====================================

// Create Notification (Internal/Admin Use)
router.post(
  "/",
  authMiddleware,
  createNotification
);

// Get All Notifications
router.get(
  "/",
  authMiddleware,
  getUserNotifications
);

// Get Unread Notifications
router.get(
  "/unread",
  authMiddleware,
  getUnreadNotifications
);

// Mark Single Notification as Read
router.put(
  "/:notificationId/read",
  authMiddleware,
  markAsRead
);

// Mark All Notifications as Read
router.put(
  "/read-all",
  authMiddleware,
  markAllAsRead
);

// Delete Single Notification
router.delete(
  "/:notificationId",
  authMiddleware,
  deleteNotification
);

// Delete All Notifications
router.delete(
  "/",
  authMiddleware,
  deleteAllNotifications
);

module.exports = router;