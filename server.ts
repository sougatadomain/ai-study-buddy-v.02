import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please configure it in your Secrets/Environment.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. AI Chat Endpoint
app.post("/api/chat", async (req: Request, res: Response) => {
  try {
    const { message, history } = req.body;
    if (!message) {
       res.status(400).json({ error: "Message is required." });
       return;
    }

    const ai = getGeminiClient();
    
    // Formatting history correctly for Gemini API
    // Gemini expects contents as: { role: 'user' | 'model', parts: [{ text: string }] }
    const contents: any[] = [];
    
    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        contents.push({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }],
        });
      });
    }
    
    // Add the current message
    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction: `You are AI Study Buddy, an advanced, encouraging, and mentoring AI studying assistant. 
Help the student learn key academic concepts, tackle difficult homework questions, summarize topics, or organize study notes.
Make sure to format your answers clearly using Markdown (headers, bolding, lists, code-blocks and LaTeX-like formatting if necessary). 
Do NOT talk down to the student. Keep the voice friendly, inspirational, and mentoring. 
Your tone should motivate the student. Keep explanations concise, practical, and structured.`,
      },
    });

    const reply = response.text || "Sorry, I couldn't generate a response.";
    res.json({ reply });
  } catch (error: any) {
    console.error("Error in /api/chat:", error);
    res.status(500).json({ error: error.message || "An error occurred with the AI agent." });
  }
});

// 2. Notes Generator Endpoint
app.post("/api/generate-notes", async (req: Request, res: Response) => {
  try {
    const { topic, detailLevel } = req.body;
    if (!topic) {
       res.status(400).json({ error: "Topic is required" });
       return;
    }

    const ai = getGeminiClient();
    const prompt = `Generate extremely comprehensive, clear, and beautifully structured study notes about the following topic: "${topic}". The detail level requested is: ${detailLevel || "intermediate"}. Include:
1. Executive Summary: Core ideas at a glance.
2. Direct Explanations: Deconstruct complex sub-topics with intuitive analogies.
3. Key Concepts & Definitions: Highlight essential terms.
4. Examples / Realistic Use Cases: Walk through practical scenarios or step-by-step calculations.
5. Study Tips & Mnemonics: Provide tips for remembering this material easily.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an award-winning university academic. Generate notes optimized for student retention. Format the notes beautifully using Markdown with clear heading sizes, tables, lists, and highlighting. Do not include any meta-introductions (like 'Here are your notes') or conclusions; directly begin with the main Markdown title.",
      }
    });

    const notes = response.text || "Failed to generate study notes for this topic.";
    res.json({ notes });
  } catch (error: any) {
    console.error("Error in /api/generate-notes:", error);
    res.status(500).json({ error: error.message || "Failed to generate study notes." });
  }
});

// 3. Quiz Maker Endpoint
app.post("/api/generate-quiz", async (req: Request, res: Response) => {
  try {
    const { topic, difficulty } = req.body;
    if (!topic) {
       res.status(400).json({ error: "Topic is required." });
       return;
    }

    const ai = getGeminiClient();
    const prompt = `Generate exactly 5 original academic multiple-choice questions (MCQs) for a quiz covering: "${topic}". 
The difficulty level is "${difficulty || "medium"}". Ensure the questions test core knowledge, conceptual understanding, and practical reasoning.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            questions: {
              type: Type.ARRAY,
              description: "List of 5 multiple choice questions.",
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING, description: "The quiz question being asked." },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Exactly 4 options for the student to choose from."
                  },
                  correctAnswerIndex: { type: Type.INTEGER, description: "The index (0 to 3) of the correct answer in the options array." },
                  explanation: { type: Type.STRING, description: "A detailed explanation of why the answer is correct and why the others are not, to foster learning." }
                },
                required: ["question", "options", "correctAnswerIndex", "explanation"]
              }
            }
          },
          required: ["questions"]
        }
      }
    });

    let jsonStr = response.text || "{}";
    const quizData = JSON.parse(jsonStr.trim());
    res.json(quizData);
  } catch (error: any) {
    console.error("Error in /api/generate-quiz:", error);
    res.status(500).json({ error: error.message || "Failed to generate dynamic quiz." });
  }
});

// Export app for Vercel serverless integration
export default app;

// Start server if not running in Vercel Serverless environment
if (!process.env.VERCEL) {
  async function startServer() {
    if (process.env.NODE_ENV !== "production") {
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: "spa",
      });
      app.use(vite.middlewares);
      console.log("Vite development middleware integrated.");
    } else {
      const distPath = path.join(process.cwd(), "dist");
      app.use(express.static(distPath));
      app.get("*", (req: Request, res: Response) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`AI Study Buddy server active on http://0.0.0.0:${PORT}`);
    });
  }

  startServer();
}
