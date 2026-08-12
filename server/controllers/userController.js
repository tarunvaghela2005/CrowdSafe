
const User = require("../models/User");
const Report = require("../models/Report");

// =====================================================
// Get All Users
// @route   GET /api/users
// @access  Admin
// =====================================================

exports.getAllUsers = async (req, res) => {

    try {

        const users = await User.find().select(
            "-password -resetPasswordToken -resetPasswordExpire"
        );

        res.status(200).json({
            success: true,
            data: users
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// =====================================================
// Get Single User
// @route   GET /api/users/:id
// @access  Admin
// =====================================================

exports.getUserById = async (req, res) => {

    try {

        const user = await User.findById(
            req.params.id
        ).select(
            "-password -resetPasswordToken -resetPasswordExpire"
        );

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        res.status(200).json({
            success: true,
            data: user
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// =====================================================
// Update User Role
// @route   PATCH /api/users/:id/role
// @access  Admin
// =====================================================

exports.updateUserRole = async (req, res) => {

    try {

        const { role } = req.body;

        const user = await User.findByIdAndUpdate(
            req.params.id,
            { role },
            {
                new: true
            }
        ).select(
            "-password -resetPasswordToken -resetPasswordExpire"
        );

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        res.status(200).json({
            success: true,
            message: "User role updated successfully",
            data: user
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// =====================================================
// Delete User
// @route   DELETE /api/users/:id
// @access  Admin
// =====================================================

exports.deleteUser = async (req, res) => {

    try {

        const user = await User.findByIdAndDelete(
            req.params.id
        );

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// =====================================================
// User Dashboard
// @route   GET /api/users/dashboard
// @access  Private
// =====================================================

exports.getDashboard = async (req, res) => {

    try {

        const user = await User.findById(
            req.user.id
        ).select(
            "-password -resetPasswordToken -resetPasswordExpire"
        );


        // -----------------------------
        // Statistics
        // -----------------------------

        const totalReports =
            await Report.countDocuments({
                reportedBy: req.user.id
            });


        const pendingReports =
            await Report.countDocuments({
                reportedBy: req.user.id,
                status: "Pending"
            });


        const verifiedReports =
            await Report.countDocuments({
                reportedBy: req.user.id,
                status: "Verified"
            });


        const resolvedReports =
            await Report.countDocuments({
                reportedBy: req.user.id,
                status: "Resolved"
            });


        // -----------------------------
        // Recent Reports
        // -----------------------------

        const recentReports =
            await Report.find({
                reportedBy: req.user.id
            })
                .populate("category")
                .populate(
                    "reportedBy",
                    "-password"
                )
                .sort({
                    createdAt: -1
                })
                .limit(5);


        res.status(200).json({

            success: true,

            data: {

                user,

                statistics: {

                    totalReports,
                    pendingReports,
                    verifiedReports,
                    resolvedReports

                },

                recentReports

            }

        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// =====================================================
// Get User Report History
// @route   GET /api/users/reports
// @access  Private
// =====================================================

exports.getUserReports = async (req, res) => {

    console.log("🔥 USER REPORT ROUTE HIT");
    console.log("Logged User:", req.user);

    try {

        const reports = await Report.find({
            reportedBy: req.user.id
        })
            .populate("category")
            .populate(
                "reportedBy",
                "name email role"
            )
            .sort({
                createdAt: -1
            });


        console.log(
            "Reports Found:",
            reports.length
        );

        console.log(reports);


        res.status(200).json({

            success: true,

            count: reports.length,

            data: reports

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// =====================================================
// Search User Reports
// @route   GET /api/users/reports/search
// @access  Private
// =====================================================

exports.searchUserReports = async (req, res) => {

    try {

        const {
            keyword,
            status
        } = req.query;


        // -----------------------------
        // Logged-in user's reports only
        // -----------------------------

        const query = {

            reportedBy: req.user.id

        };


        // -----------------------------
        // Search title / description
        // -----------------------------

        if (keyword) {

            query.$or = [

                {
                    title: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    description: {
                        $regex: keyword,
                        $options: "i"
                    }
                }

            ];

        }


        // -----------------------------
        // Filter by status
        // -----------------------------

        if (status) {

            query.status = status;

        }


        const reports =
            await Report.find(query)
                .populate("category")
                .populate(
                    "reportedBy",
                    "-password"
                )
                .sort({
                    createdAt: -1
                });


        res.status(200).json({

            success: true,

            count: reports.length,

            data: reports

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// =====================================================
// Get Logged-in User Profile
// @route   GET /api/users/profile
// @access  Private
// =====================================================

exports.getProfile = async (req, res) => {

    try {

        const user =
            await User.findById(
                req.user.id
            ).select(
                "-password -resetPasswordToken -resetPasswordExpire"
            );


        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User not found"

            });

        }


        res.status(200).json({

            success: true,

            data: user

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


const bcrypt = require("bcrypt");
const cloudinary = require("../config/cloudinary");

// =====================================================
// Update Logged-in User Profile
// @route   PUT /api/users/profile
// @access  Private
// =====================================================

exports.updateProfile = async (req, res) => {

    try {

        const {
            name,
            phone,
            dateOfBirth,
            profileImage
        } = req.body;


        const user =
            await User.findById(
                req.user.id
            );


        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }


        if (name !== undefined) {
            user.name = name.trim();
        }


        if (phone !== undefined) {
            user.phone = phone.trim();
        }


        if (dateOfBirth !== undefined) {

            if (dateOfBirth === "") {
                user.dateOfBirth = null;
            } else {
                const parsedDate = new Date(dateOfBirth);
                if (isNaN(parsedDate.getTime())) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid date of birth"
                    });
                }
                user.dateOfBirth = parsedDate;
            }

        }

        // Upload Profile Avatar to Cloudinary if file provided or base64
        if (req.file) {
            const result = await cloudinary.uploader.upload(
                `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`,
                { folder: "CrowdSafe/Avatars" }
            );
            user.profileImage = result.secure_url;
        } else if (profileImage && profileImage.startsWith("data:image")) {
            const result = await cloudinary.uploader.upload(profileImage, {
                folder: "CrowdSafe/Avatars"
            });
            user.profileImage = result.secure_url;
        } else if (profileImage) {
            user.profileImage = profileImage;
        }


        await user.save();


        const updatedUser =
            await User.findById(
                req.user.id
            ).select(
                "-password -resetPasswordToken -resetPasswordExpire"
            );


        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: updatedUser
        });

    } catch (error) {
        console.error("Update Profile Error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }

};

// =====================================================
// Change User Password
// @route   POST /api/users/change-password
// @access  Private
// =====================================================

exports.changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Please provide both current and new password."
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: "New password must be at least 6 characters long."
            });
        }

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(currentPassword, user.password);

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Current password is incorrect."
            });
        }

        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();

        res.status(200).json({
            success: true,
            message: "Password changed successfully."
        });

    } catch (error) {
        console.error("Change Password Error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

