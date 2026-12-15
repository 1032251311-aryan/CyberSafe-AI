
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import Groq from "groq-sdk";

// Get the current folder path
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from backend/.env
dotenv.config({
    path: path.join(__dirname, ".env"),
    override: true
});

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Groq AI
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

// Homepage / backend health check
app.get("/", (req, res) => {
    res.send("CyberSafe AI backend is running!");
});

// AI poster generation route
app.post("/api/generate", async (req, res) => {
    try {
        const { topic, audience, customText } = req.body;

        if (!topic || !audience) {
            return res.status(400).json({
                error: "Please select a topic and audience."
            });
        }

        const prompt = `
You are a professional cybersecurity awareness content creator.

Create content for a cybersecurity awareness poster.

Topic: ${topic}
Target Audience: ${audience}
Additional Message: ${customText || "None"}

Generate:
1. A short powerful headline.
2. A meaningful awareness subtitle.
3. Exactly four simple cybersecurity safety tips.

Return ONLY valid JSON in this format:

{
    "title": "Your headline",
    "subtitle": "Your awareness message",
    "tips": [
        "First safety tip",
        "Second safety tip",
        "Third safety tip",
        "Fourth safety tip"
    ]
}

Use simple English and accurate cybersecurity advice.
Do not include Markdown or explanations.
`;

        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            model: "openai/gpt-oss-20b",
            temperature: 0.7,
            max_completion_tokens: 500
        });

        const aiText = completion.choices[0].message.content;

        if (!aiText) {
            throw new Error("AI returned an empty response.");
        }

        const jsonText = aiText.match(/\{[\s\S]*\}/);

        if (!jsonText) {
            throw new Error("AI did not return valid JSON.");
        }

        const result = JSON.parse(jsonText[0]);

        // Validate AI response
        if (
            typeof result.title !== "string" ||
            typeof result.subtitle !== "string" ||
            !Array.isArray(result.tips) ||
            result.tips.length !== 4 ||
            !result.tips.every(tip => typeof tip === "string")
        ) {
            throw new Error("AI response format is incorrect.");
        }

        res.json(result);

    } catch (error) {
        console.error("GROQ AI ERROR:", error);

        res.status(500).json({
            error: error.message || "Unable to generate poster content."
        });
    }
});

// Start backend server
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`CyberSafe AI backend running on port ${PORT}`);
});
