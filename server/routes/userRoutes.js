const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const {
    getAllUsers,
    getUserById,
    updateUserRole,
    deleteUser,
    getDashboard,
    getUserReports,
    searchUserReports,
    getProfile,
    updateProfile,
    changePassword
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// ================= USER ROUTES =================

// Dashboard
router.get("/dashboard", protect, getDashboard);

// Report History
router.get("/reports", protect, getUserReports);

// Search Reports
router.get("/reports/search", protect, searchUserReports);

// Profile
router.get("/profile", protect, getProfile);
router.put("/profile", protect, upload.single("profileImage"), updateProfile);

// Change Password
router.post("/change-password", protect, changePassword);

// ================= ADMIN ROUTES =================

// Get all users
router.get(
    "/",
    protect,
    authorizeRoles("admin"),
    getAllUsers
);

// Get single user
router.get(
    "/:id",
    protect,
    authorizeRoles("admin"),
    getUserById
);

// Update role
router.patch(
    "/:id/role",
    protect,
    authorizeRoles("admin"),
    updateUserRole
);

// Delete user
router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteUser
);

module.exports = router;