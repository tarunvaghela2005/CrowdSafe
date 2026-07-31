const Report = require("../models/Report");
const cloudinary = require("../config/cloudinary");
const Notification = require("../models/Notification");
const sendEmail = require("../services/emailService");
const { getIO } = require("../socket/socket");


// Create Report
const createReport = async (req, res) => {
    try {
        console.log("========== CREATE REPORT ==========");
        console.log("Body:", req.body);
        console.log("Files:", req.files);
        console.log("User:", req.user);


        if (!req.body) {
            return res.status(400).json({
                success: false,
                message: "Request body is missing"
            });
        }


        let {
            title,
            description,
            category,
            location,
            priority
        } = req.body;


        if (!title || !description || !category || !location) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        if (typeof location === "string") {
            try {
                location = JSON.parse(location);
            } catch (err) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid location format"
                });
            }
        }




        // Upload Images to Cloudinary
        let imageUrls = [];


        if (req.files && req.files.length > 0) {

            for (let file of req.files) {

                const result = await cloudinary.uploader.upload(
                    `data:${file.mimetype};base64,${file.buffer.toString("base64")}`,
                    {
                        folder: "CrowdSafe/Reports"
                    }
                );


                imageUrls.push(result.secure_url);
            }
        }
        console.log("Creating report with:", {
            title,
            description,
            category,
            location,
            priority,
            reportedBy: req.user.id,
            imageUrls
        });

        console.log("Saving report...");

        // ==========================
        // Get AI Result From Frontend
        // ==========================

        let aiResult = null;


        if (req.body.aiAnalysis) {

            try {

                aiResult = JSON.parse(
                    req.body.aiAnalysis
                );

                console.log(
                    "Received AI Result:",
                    JSON.stringify(aiResult, null, 2)
                );

            } catch (error) {

                console.log(
                    "AI JSON Parse Error:",
                    error.message
                );

            }

        }



        // ==========================
        // Create Report
        // ==========================

        const report = await Report.create({

            title,

            description,

            category,

            reportedBy: req.user.id,

            location,

            priority:
                aiResult?.priority ||
                priority ||
                "Medium",

            images: imageUrls,

            aiAnalysis: {

                category:
                    aiResult?.category || "",

                priority:
                    aiResult?.priority || "",

                confidence:
                    aiResult?.confidence || 0,

                // NEW FIELD
                riskScore:
                    aiResult?.riskScore || 0,

                summary:
                    aiResult?.summary || "",

                reason:
                    aiResult?.reason || "",

                fakeReportProbability:
                    aiResult?.fakeReportProbability || "",

                duplicate:
                    aiResult?.duplicate || null,

                imageVerification:
                    aiResult?.imageVerification || null

            }
        });

        console.log("Report saved successfully!");
        console.log(report);



        try {
            const notification = await Notification.create({
                user: report.reportedBy,
                title: "Report Submitted",
                message: `Your report "${report.title}" has been submitted successfully.`,
                type: "Report"
            });


        } catch (err) {
            console.log("Notification Error:", err);
        }


        res.status(201).json({

            success: true,
            message: "Report created successfully",
            data: report

        });



    } catch (error) {

        console.error("CREATE REPORT ERROR:");
        console.error(error);

        if (error.errors) {
            console.error(error.errors);
        }

        res.status(500).json({

            success: false,
            message: error.message

        });
    }
};

// Admin Dashboard Statistics
const getReportStatistics = async (req, res) => {

    try {

        const totalReports = await Report.countDocuments();

        const pendingReports = await Report.countDocuments({
            status: "Pending"
        });

        const verifiedReports = await Report.countDocuments({
            status: "Verified"
        });

        const resolvedReports = await Report.countDocuments({
            status: "Resolved"
        });

        res.status(200).json({
            success: true,
            data: {
                totalReports,
                pendingReports,
                verifiedReports,
                resolvedReports
            }
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};



// Get All Reports
const getReports = async (req, res) => {

    try {

        const reports = await Report.find()
            .populate("category")
            .populate("reportedBy", "-password")



        res.status(200).json({

            success: true,
            count: reports.length,
            data: reports

        });


    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,
            message: error.message

        });
    }
};

const getMyReports = async (req, res) => {
    try {
        const reports = await Report.find({
            reportedBy: req.user.id
        })
            .populate("category")
            .populate("reportedBy", "name email role")
            .sort({ createdAt: -1 });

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


// Get Single Report
const getReportById = async (req, res) => {

    try {

        const report = await Report.findById(req.params.id)
            .populate("category")
            .populate("reportedBy", "name email role");;


        if (!report) {

            return res.status(404).json({

                success: false,
                message: "Report not found"

            });

        }


        res.status(200).json({

            success: true,
            data: report

        });


    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,
            message: error.message

        });
    }
};

// Update Report
const updateReport = async (req, res) => {

    try {

        // Find the report
        const report = await Report.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found"
            });
        }

        // Check ownership or admin
        if (
            report.reportedBy.toString() !== req.user.id &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to update this report"
            });
        }

        // Update report
        const updatedReport = await Report.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                returnDocument: "after",
                runValidators: true
            }
        ).populate("reportedBy", "-password");

        res.status(200).json({
            success: true,
            message: "Report updated successfully",
            data: updatedReport
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Update Report Status
const updateReportStatus = async (req, res) => {

    try {

        // Only admin can update report status
        if (req.user.role !== "admin") {

            return res.status(403).json({
                success: false,
                message: "Only admin can update report status"
            });

        }


        let report = await Report.findByIdAndUpdate(

            req.params.id,

            {
                status: req.body.status
            },

            {
                returnDocument: "after",
                runValidators: true
            }

        ).populate("category")
            .populate("reportedBy", "name email role");


        if (!report) {

            return res.status(404).json({

                success: false,
                message: "Report not found"

            });

        }


        // Email Notification
        try {

            await sendEmail(

                report.reportedBy.email,

                "CrowdSafe Report Status Updated",

                `Hello ${report.reportedBy.name},

Your report "${report.title}" status has been updated.

Current Status: ${report.status}

Thank you for using CrowdSafe.`

            );


            console.log("Status update email sent");


        } catch (error) {

            console.log(
                "Email notification error:",
                error.message
            );

        }



        // Save Notification in Database
        try {

            await Notification.create({

                user: report.reportedBy._id,

                title: "Report Status Updated",

                message: `Your report "${report.title}" status is now ${report.status}`,

                type: "Report"

            });


            console.log("Database notification created");


        } catch (error) {

            console.log(
                "Database notification error:",
                error.message
            );

        }



        // Socket.IO Realtime Notification
        try {

            getIO()
                .to(report.reportedBy._id.toString())
                .emit("notification", {

                    title: "Report Status Updated",

                    message: `Your report "${report.title}" status is now ${report.status}`

                });


            console.log("Realtime notification sent");


        } catch (error) {

            console.log(
                "Socket notification error:",
                error.message
            );

        }



        res.status(200).json({

            success: true,
            message: "Report status updated successfully",
            data: report

        });


    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};
// Delete Report
const deleteReport = async (req, res) => {

    try {

        const report = await Report.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found"
            });
        }

        // Admin can delete any report
        if (req.user.role !== "admin") {

            // User can delete only their own report
            if (report.reportedBy.toString() !== req.user.id) {
                return res.status(403).json({
                    success: false,
                    message: "You are not authorized to delete this report"
                });
            }

        }

        await Report.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Report deleted successfully"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};



module.exports = {

    createReport,
    getReports,
    getReportStatistics,
    getReportById,
    getMyReports,
    updateReport,
    updateReportStatus,
    deleteReport


};