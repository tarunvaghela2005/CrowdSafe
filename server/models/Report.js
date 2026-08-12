const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true
        },

        reportedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        location: {
            latitude: {
                type: Number,
                required: true
            },

            longitude: {
                type: Number,
                required: true
            },

            address: {
                type: String,
                default: ""
            }
        },

        images: [
            {
                type: String
            }
        ],

        status: {
            type: String,
            enum: [
                "Pending",
                "Verified",
                "Rejected",
                "Resolved"
            ],
            default: "Pending"
        },

        priority: {
            type: String,
            enum: [
                "Low",
                "Medium",
                "High",
                "Critical"
            ],
            default: "Medium"
        },

        adminRemark: {
            type: String,
            default: ""
        },

        // ==========================
        // AI Analysis
        // ==========================
        aiAnalysis: {

            category: {
                type: String,
                default: ""
            },

            priority: {
                type: String,
                default: ""
            },

            confidence: {
                type: Number,
                default: 0
            },

            // AI Risk Score
            riskScore: {
                type: Number,
                default: 0
            },

            summary: {
                type: String,
                default: ""
            },

            reason: {
                type: String,
                default: ""
            },

            fakeReportProbability: {
                type: String,
                default: ""
            },

            // Duplicate Detection
            duplicate: {
                type: Object,
                default: null
            },

            // AI Image Verification
            imageVerification: {
                type: Object,
                default: null
            },

            isFake: {
                type: Boolean,
                default: false
            },

            fakeProbability: {
                type: Number,
                default: 0
            },

        }

    },
    {
        timestamps: true
    }
);

// Database Indexes for Fast Dashboard Queries & Filtering
reportSchema.index({ reportedBy: 1, createdAt: -1 });
reportSchema.index({ status: 1 });
reportSchema.index({ priority: 1 });
reportSchema.index({ "aiAnalysis.riskScore": -1 });

module.exports = mongoose.model("Report", reportSchema);