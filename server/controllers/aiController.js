const { analyzeIncident } = require("../services/aiService");

const analyzeReport = async (req, res) => {

    try {

        const {
            title,
            description
        } = req.body;

        // Validation
        if (!title || !description) {

            return res.status(400).json({
                success: false,
                message: "Title and description are required."
            });

        }

        // Analyze incident using Gemini AI
        const result = await analyzeIncident(
            title,
            description
        );

        return res.status(200).json({
            success: true,
            data: result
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