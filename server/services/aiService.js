const { GoogleGenAI } = require("@google/genai");
const INCIDENT_PROMPT = require("../utils/aiPrompt");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const analyzeIncident = async (title, description) => {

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

        let text = response.text.trim();

        // Remove markdown code block if Gemini returns it
        text = text
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        return JSON.parse(text);

    } catch (error) {

        console.error("Gemini AI Error:", error);

        throw new Error("Failed to analyze incident.");

    }

};

module.exports = {
    analyzeIncident
};