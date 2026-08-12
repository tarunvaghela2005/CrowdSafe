const express = require("express");
const router = express.Router();

const {
    createNotification,
    getMyNotifications,
    getUnreadNotificationCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification
} = require("../controllers/notificationController");

const authMiddleware = require("../middleware/authMiddleware");


// Create Notification
router.post(
    "/",
    authMiddleware,
    createNotification
);


// Get Logged-in User Notifications
router.get(
    "/my",
    authMiddleware,
    getMyNotifications
);

// Mark All Notifications as Read
router.patch(
    "/read-all",
    authMiddleware,
    markAllNotificationsAsRead
);

// Mark Notification as Read
router.patch(
    "/:id/read",
    authMiddleware,
    markNotificationAsRead
);


// Delete Notification
router.delete(
    "/:id",
    authMiddleware,
    deleteNotification
);


module.exports = router;