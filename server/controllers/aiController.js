const { analyzeIncident } = require("../services/aiService");

const analyzeReport = async (req, res) => {

    console.log("===== AI REQUEST =====");
    console.log(
        "Content-Type:",
        req.headers["content-type"]
    );
    console.log("Body:", req.body);
    console.log("File:", req.file);
    console.log("======================");

    try {

        const {
            title,
            description,
            location
        } = req.body;


        // =====================================
        // Validate required fields
        // =====================================

        if (!title || !description) {

            return res.status(400).json({

                success: false,

                message:
                    "Title and description are required."

            });

        }


        // =====================================
        // Parse GPS location
        // =====================================

        let parsedLocation = null;


        if (location) {

            try {

                parsedLocation =
                    JSON.parse(location);

            } catch (error) {

                console.error(
                    "Location JSON Parse Error:",
                    error
                );

            }

        }


        console.log(
            "Parsed Location:",
            parsedLocation
        );


        // =====================================
        // Get uploaded image
        // =====================================

        const imageBuffer =
            req.file
                ? req.file.buffer
                : null;


        const mimeType =
            req.file
                ? req.file.mimetype
                : null;


        // =====================================
        // AI Incident Analysis
        // + Duplicate Detection
        // + Image Verification
        // + Location Verification
        // =====================================

        const aiResult =
            await analyzeIncident(

                title,

                description,

                parsedLocation,

                imageBuffer,

                mimeType

            );


        // =====================================
        // Return AI Result
        // =====================================

        return res.status(200).json({

            success: true,

            data: aiResult

        });


    } catch (error) {

        console.error(
            "AI Controller Error:",
            error
        );


        return res.status(500).json({

            success: false,

            message:
                error.message ||
                "AI analysis failed."

        });

    }

};


module.exports = {
    analyzeReport
};