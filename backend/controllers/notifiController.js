const Notification = require("../models/Notification");
const User = require("../models/User");


// =======================================================
// Create Notification
// =======================================================

const createNotification = async (req, res) => {

    try {

        const { userId, message, type } = req.body;

        if (!userId || !message || !type) {

            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });

        }

        const user = await User.findById(userId);

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found."
            });

        }

        const notification = await Notification.create({

            userId,

            message,

            type

        });

        return res.status(201).json({

            success: true,

            message: "Notification created successfully.",

            notification

        });

    } catch (error) {

        console.error("Create Notification Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

            error: error.message

        });

    }

};



// =======================================================
// Get Logged-in User Notifications
// =======================================================

const getUserNotifications = async (req, res) => {

    try {

        const notifications = await Notification.find({

            userId: req.user.id

        }).sort({

            createdAt: -1

        });

        return res.status(200).json({

            success: true,

            count: notifications.length,

            notifications

        });

    } catch (error) {

        console.error("Notifications Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

            error: error.message

        });

    }

};



// =======================================================
// Get Unread Notifications
// =======================================================

const getUnreadNotifications = async (req, res) => {

    try {

        const notifications = await Notification.find({

            userId: req.user.id,

            isRead: false

        }).sort({

            createdAt: -1

        });

        return res.status(200).json({

            success: true,

            unreadCount: notifications.length,

            notifications

        });

    } catch (error) {

        console.error("Unread Notification Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

            error: error.message

        });

    }

};
// =======================================================
// Mark Notification as Read
// =======================================================

const markAsRead = async (req, res) => {

    try {

        const { notificationId } = req.params;

        const notification = await Notification.findById(notificationId);

        if (!notification) {

            return res.status(404).json({
                success: false,
                message: "Notification not found."
            });

        }

        // Ensure the notification belongs to the logged-in user
        if (notification.userId.toString() !== req.user.id) {

            return res.status(403).json({
                success: false,
                message: "Unauthorized access."
            });

        }

        notification.isRead = true;

        await notification.save();

        return res.status(200).json({

            success: true,

            message: "Notification marked as read.",

            notification

        });

    } catch (error) {

        console.error("Mark Notification Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

            error: error.message

        });

    }

};



// =======================================================
// Mark All Notifications as Read
// =======================================================

const markAllAsRead = async (req, res) => {

    try {

        const result = await Notification.updateMany(

            {
                userId: req.user.id,
                isRead: false
            },

            {
                $set: {
                    isRead: true
                }
            }

        );

        return res.status(200).json({

            success: true,

            message: "All notifications marked as read.",

            modifiedCount: result.modifiedCount

        });

    } catch (error) {

        console.error("Mark All Notification Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

            error: error.message

        });

    }

};



// =======================================================
// Delete Single Notification
// =======================================================

const deleteNotification = async (req, res) => {

    try {

        const { notificationId } = req.params;

        const notification = await Notification.findById(notificationId);

        if (!notification) {

            return res.status(404).json({

                success: false,

                message: "Notification not found."

            });

        }

        if (notification.userId.toString() !== req.user.id) {

            return res.status(403).json({

                success: false,

                message: "Unauthorized access."

            });

        }

        await Notification.findByIdAndDelete(notificationId);

        return res.status(200).json({

            success: true,

            message: "Notification deleted successfully."

        });

    } catch (error) {

        console.error("Delete Notification Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

            error: error.message

        });

    }

};



// =======================================================
// Delete All Notifications
// =======================================================

const deleteAllNotifications = async (req, res) => {

    try {

        const result = await Notification.deleteMany({

            userId: req.user.id

        });

        return res.status(200).json({

            success: true,

            message: "All notifications deleted successfully.",

            deletedCount: result.deletedCount

        });

    } catch (error) {

        console.error("Delete All Notifications Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error",

            error: error.message

        });

    }

};



// =======================================================
// Module Exports
// =======================================================

module.exports = {

    createNotification,

    getUserNotifications,

    getUnreadNotifications,

    markAsRead,

    markAllAsRead,

    deleteNotification,

    deleteAllNotifications

};