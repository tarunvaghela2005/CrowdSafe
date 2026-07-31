const { GoogleGenAI } = require("@google/genai");
const IMAGE_PROMPT = require("../utils/imagePrompt");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const verifyImage = async (
    imageBuffer,
    mimeType,
    title,
    description
) => {

    try {

        const imageBase64 = imageBuffer.toString("base64");

        const prompt = `
${IMAGE_PROMPT}

Incident Title:
${title}

Incident Description:
${description}
`;

        const response = await ai.models.generateContent({

            model: "gemini-3.6-flash",

            contents: [

                {
                    text: prompt
                },

                {
                    inlineData: {

                        mimeType: mimeType || "image/jpeg",

                        data: imageBase64

                    }

                }

            ]

        });

        let text = response.text
            .trim()
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        return JSON.parse(text);

    } catch (error) {

        console.error("Image Verification Error:", error);

        throw new Error("Failed to verify incident image.");

    }

};

module.exports = verifyImage;