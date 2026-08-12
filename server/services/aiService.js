const { GoogleGenAI } = require("@google/genai");

const INCIDENT_PROMPT = require("../utils/aiPrompt");
const detectDuplicate = require("../utils/duplicateDetector");
const verifyImage = require("./imageVerificationService");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const analyzeIncident = async (
    title,
    description,
    location = null,
    imageBuffer = null,
    mimeType = "image/jpeg"
) => {
    try {
        const locationText = location && location.latitude && location.longitude
            ? `Captured GPS Location: Latitude ${location.latitude}, Longitude ${location.longitude}`
            : "No live GPS location captured.";

        const prompt = `
            ${INCIDENT_PROMPT}

            Incident Title:
            ${title}

            Incident Description:
            ${description}

            ${locationText}
        `;

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: prompt
        });

        let text = response.text
            .trim()
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        const aiResult = JSON.parse(text);

        // Validate AI Response
        aiResult.category = aiResult.category || "Other";
        aiResult.priority = aiResult.priority || "Medium";
        aiResult.confidence = Number(aiResult.confidence) || 0;
        aiResult.summary = aiResult.summary || "";
        aiResult.reason = aiResult.reason || "";

        if (aiResult.riskScore === undefined || aiResult.riskScore === null) {
            switch (aiResult.priority) {
                case "Critical":
                    aiResult.riskScore = 95;
                    break;
                case "High":
                    aiResult.riskScore = 80;
                    break;
                case "Medium":
                    aiResult.riskScore = 60;
                    break;
                default:
                    aiResult.riskScore = 30;
            }
        } else {
            aiResult.riskScore = Number(aiResult.riskScore) || 0;
        }

        aiResult.fakeReportProbability = aiResult.fakeReportProbability || "Low";

        let fakeProbability = 10;
        const fakeLevel = String(aiResult.fakeReportProbability).toLowerCase();

        switch (fakeLevel) {
            case "high":
                fakeProbability = 90;
                break;
            case "medium":
                fakeProbability = 50;
                break;
            case "low":
            default:
                fakeProbability = 10;
                break;
        }

        // =====================================
        // LOCATION CONSISTENCY VERIFICATION
        // =====================================
        if (aiResult.locationVerification && aiResult.locationVerification.isConsistent === false) {
            console.log("⚠️ Location Mismatch Detected by Gemini AI!");
            fakeProbability = Math.max(fakeProbability, 85);
            aiResult.fakeReportProbability = "High";
            if (!aiResult.reason.includes("Location Mismatch")) {
                aiResult.reason = `Location Mismatch Warning: ${aiResult.locationVerification.reason || "Reported landmark differs from live GPS position."} ` + aiResult.reason;
            }
        }

        // Duplicate Detection
        aiResult.duplicate = await detectDuplicate(title, description);

        // Image Verification
        if (imageBuffer) {
            aiResult.imageVerification = await verifyImage(
                imageBuffer,
                mimeType,
                title,
                description
            );
        }

        // Image Mismatch -> Fake Report
        if (aiResult.imageVerification) {
            const imageResult = aiResult.imageVerification;
            const imageMatch = imageResult.matchesIncident;
            const imageConfidence = Number(imageResult.confidence) || 0;

            if (imageMatch === false && imageConfidence >= 90) {
                fakeProbability = Math.max(fakeProbability, 90);
                aiResult.fakeReportProbability = "High";
            } else if (imageMatch === false && imageConfidence >= 70) {
                fakeProbability = Math.max(fakeProbability, 75);
                aiResult.fakeReportProbability = "High";
            } else if (imageMatch === false) {
                fakeProbability = Math.max(fakeProbability, 60);
                aiResult.fakeReportProbability = "Medium";
            }
        }

        // Duplicate Report Adjustment
        if (aiResult.duplicate && aiResult.duplicate.isDuplicate === true) {
            const similarity = Number(aiResult.duplicate.similarity) || 0;
            if (similarity >= 90) {
                fakeProbability = Math.max(fakeProbability, 80);
            } else if (similarity >= 75) {
                fakeProbability = Math.max(fakeProbability, 60);
            }
        }

        aiResult.fakeProbability = fakeProbability;

        if (fakeProbability >= 75) {
            aiResult.fakeReportProbability = "High";
        } else if (fakeProbability >= 40) {
            aiResult.fakeReportProbability = "Medium";
        } else {
            aiResult.fakeReportProbability = "Low";
        }

        aiResult.isFake = fakeProbability >= 75;

        console.log("========== AI RESULT WITH LOCATION VERIFICATION ==========");
        console.log(JSON.stringify(aiResult, null, 2));

        return aiResult;
    } catch (error) {
        console.error("Gemini AI Error:", error);
        throw new Error("Failed to analyze incident.");
    }
};

module.exports = {
    analyzeIncident
};
