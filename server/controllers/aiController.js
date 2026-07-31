

const { analyzeIncident } = require("../services/aiService");

const analyzeReport = async (req, res) => {

    console.log("===== AI REQUEST =====");
    console.log("Content-Type:", req.headers["content-type"]);
    console.log("Body:", req.body);
    console.log("File:", req.file);
    console.log("======================");

    try {

        const {
            title,
            description
        } = req.body;

        if (!title || !description) {

            return res.status(400).json({
                success: false,
                message: "Title and description are required."
            });

        }

        // Get uploaded image buffer (memoryStorage)
        const imageBuffer = req.file
            ? req.file.buffer
            : null;

        const mimeType = req.file ? req.file.mimetype : null;

        // AI Incident Analysis + Duplicate Detection + Image Verification
        const aiResult = await analyzeIncident(
            title,
            description,
            imageBuffer,
            mimeType
        );

        return res.status(200).json({

            success: true,

            data: aiResult

        });

    } catch (error) {

        console.error("AI Controller Error:", error);

        return res.status(500).json({

            success: false,

            message: error.message || "AI analysis failed."

        });

    }

};

module.exports = {
    analyzeReport
};