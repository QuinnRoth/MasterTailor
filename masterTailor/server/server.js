
import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is missing from .env");
}

const app = express();
const PORT = 3001;


app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const prompt = `
You are a resume tailoring assistant.

You will receive a job description and a list of resume items.

Analyze the job description and select the most relevant
projects and experiences from the user's master resume.

Each resume item has a unique ID.

Return the IDs ordered from best match to worst match.
Only return IDs that exist in the provided resume items.
`;

app.post("/api/tailor-resume", async (req, res) => {
  try {
    const { jobDescription, items } = req.body;

    if (!jobDescription || !Array.isArray(items)) {
      return res.status(400).json({
        error: "Job description and resume items are required."
      });
    }

    const input = `
      JOB DESCRIPTION:
      ${jobDescription}

      MASTER RESUME ITEMS:
      ${JSON.stringify(items)}
    `;

    const interaction = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      input,
      generation_config:{
        thinking_level: "low",
      },
      system_instruction: prompt,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "object",
          properties: {
            id: {
              type: "array",
              items: {
                type: "integer"
              }
            }
          },
          required: ["id"]
        }
      }
    });

    const result = JSON.parse(interaction.output_text);

    const validIds = new Set(items.map(item => item.id));
    const filteredIds = result.id.filter(
      id => validIds.has(id)
    );

    res.json({ ids: filteredIds });

  } catch (error) {
    console.error("Gemini request failed:", error);

    res.status(500).json({
      error: "Failed to tailor resume."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
