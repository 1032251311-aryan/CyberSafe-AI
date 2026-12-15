
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import Groq from "groq-sdk";

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.join(__dirname, ".env")
});

// Check API key
if (!process.env.GROQ_API_KEY) {
  console.error("ERROR: GROQ_API_KEY is missing!");
  process.exit(1);
}

// Initialize application
const app = express();

app.use(cors());
app.use(express.json({ limit: "10kb" }));

// Initialize Groq
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

// Backend health check
app.get("/", (req, res) => {
  res.status(200).send("CyberSafe AI backend is running!");
});

// AI poster generation
app.post("/api/generate", async (req, res) => {
  try {
    const { topic, audience, customText } = req.body || {};

    if (!topic || !audience) {
      return res.status(400).json({
        error: "Please select a cybersecurity topic and audience."
      });
    }

    const prompt = `
You are a professional cybersecurity awareness content creator.

Create content for a cybersecurity awareness poster.

Topic: ${topic}
Target Audience: ${audience}
Additional Message: ${customText || "None"}

Generate:
1. A short, powerful headline.
2. A meaningful awareness subtitle.
3. Exactly four simple cybersecurity safety tips.

Return a JSON object with exactly these fields:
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

Rules:
- Use simple English.
- Give accurate cybersecurity advice.
- Keep the headline short.
- Make the advice relevant to the selected audience.
- Do not include Markdown or explanations.
`;

    console.log("Generating poster:", { topic, audience });

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content: "You create accurate cybersecurity awareness poster content. Return only valid JSON."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      reasoning_effort: "low",
      response_format: {
        type: "json_object"
      },
      max_completion_tokens: 1200,
      temperature: 0.3
    });

    const aiText = completion.choices?.[0]?.message?.content;

    console.log("Groq response received.");

    if (!aiText || !aiText.trim()) {
      console.error("Empty AI response:", JSON.stringify(completion));

      return res.status(502).json({
        error: "Groq returned an empty response. Please try again."
      });
    }

    const result = JSON.parse(aiText);

    // Validate AI response
    if (
      typeof result.title !== "string" ||
      typeof result.subtitle !== "string" ||
      !Array.isArray(result.tips) ||
      result.tips.length !== 4 ||
      !result.tips.every(tip => typeof tip === "string")
    ) {
      throw new Error("AI returned an incorrect poster format.");
    }

    console.log("Poster generated successfully.");

    return res.status(200).json({
      title: result.title,
      subtitle: result.subtitle,
      tips: result.tips
    });

  } catch (error) {
    console.error("GROQ AI ERROR:", error);

    return res.status(500).json({
      error: error.message || "Unable to generate poster content."
    });
  }
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`CyberSafe AI backend running on port ${PORT}`);
});
