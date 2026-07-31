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
    imageBuffer = null,
    mimeType = "image/jpeg"
) => {

    try {

        const prompt = `
${INCIDENT_PROMPT}

Incident Title:
${title}

Incident Description:
${description}
`;

        const response = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents: prompt
        });

        let text = response.text
            .trim()
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        const aiResult = JSON.parse(text);

        // ----------------------------
        // Validate AI Response
        // ----------------------------

        aiResult.category = aiResult.category || "Other";

        aiResult.priority = aiResult.priority || "Medium";

        aiResult.confidence = Number(aiResult.confidence) || 0;

        // If Gemini forgets riskScore,
        // estimate it from priority.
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

            aiResult.riskScore = Number(aiResult.riskScore);

        }

        aiResult.summary = aiResult.summary || "";

        aiResult.reason = aiResult.reason || "";

        aiResult.fakeReportProbability =
            aiResult.fakeReportProbability || "Low";

        // ----------------------------
        // Duplicate Detection
        // ----------------------------

        aiResult.duplicate = await detectDuplicate(
            title,
            description
        );

        // ----------------------------
        // Image Verification
        // ----------------------------

        if (imageBuffer) {

            aiResult.imageVerification = await verifyImage(
                imageBuffer,
                mimeType,
                title,
                description
            );

        }

        console.log("========== AI RESULT ==========");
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