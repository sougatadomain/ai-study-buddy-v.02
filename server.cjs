var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// server.ts
var server_exports = {};
__export(server_exports, {
  default: () => server_default
});
module.exports = __toCommonJS(server_exports);
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json());
var aiClient = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please configure it in your Secrets/Environment.");
    }
    aiClient = new import_genai.GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return aiClient;
}
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      res.status(400).json({ error: "Message is required." });
      return;
    }
    const ai = getGeminiClient();
    const contents = [];
    if (history && Array.isArray(history)) {
      history.forEach((msg) => {
        contents.push({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      });
    }
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction: `You are AI Study Buddy, an advanced, encouraging, and mentoring AI studying assistant. 
Help the student learn key academic concepts, tackle difficult homework questions, summarize topics, or organize study notes.
Make sure to format your answers clearly using Markdown (headers, bolding, lists, code-blocks and LaTeX-like formatting if necessary). 
Do NOT talk down to the student. Keep the voice friendly, inspirational, and mentoring. 
Your tone should motivate the student. Keep explanations concise, practical, and structured.`
      }
    });
    const reply = response.text || "Sorry, I couldn't generate a response.";
    res.json({ reply });
  } catch (error) {
    console.error("Error in /api/chat:", error);
    res.status(500).json({ error: error.message || "An error occurred with the AI agent." });
  }
});
app.post("/api/generate-notes", async (req, res) => {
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
        systemInstruction: "You are an award-winning university academic. Generate notes optimized for student retention. Format the notes beautifully using Markdown with clear heading sizes, tables, lists, and highlighting. Do not include any meta-introductions (like 'Here are your notes') or conclusions; directly begin with the main Markdown title."
      }
    });
    const notes = response.text || "Failed to generate study notes for this topic.";
    res.json({ notes });
  } catch (error) {
    console.error("Error in /api/generate-notes:", error);
    res.status(500).json({ error: error.message || "Failed to generate study notes." });
  }
});
app.post("/api/generate-quiz", async (req, res) => {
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
          type: import_genai.Type.OBJECT,
          properties: {
            questions: {
              type: import_genai.Type.ARRAY,
              description: "List of 5 multiple choice questions.",
              items: {
                type: import_genai.Type.OBJECT,
                properties: {
                  question: { type: import_genai.Type.STRING, description: "The quiz question being asked." },
                  options: {
                    type: import_genai.Type.ARRAY,
                    items: { type: import_genai.Type.STRING },
                    description: "Exactly 4 options for the student to choose from."
                  },
                  correctAnswerIndex: { type: import_genai.Type.INTEGER, description: "The index (0 to 3) of the correct answer in the options array." },
                  explanation: { type: import_genai.Type.STRING, description: "A detailed explanation of why the answer is correct and why the others are not, to foster learning." }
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
  } catch (error) {
    console.error("Error in /api/generate-quiz:", error);
    res.status(500).json({ error: error.message || "Failed to generate dynamic quiz." });
  }
});
var server_default = app;
if (!process.env.VERCEL) {
  async function startServer() {
    if (process.env.NODE_ENV !== "production") {
      const vite = await (0, import_vite.createServer)({
        server: { middlewareMode: true },
        appType: "spa"
      });
      app.use(vite.middlewares);
      console.log("Vite development middleware integrated.");
    } else {
      const distPath = import_path.default.join(process.cwd(), "dist");
      app.use(import_express.default.static(distPath));
      app.get("*", (req, res) => {
        res.sendFile(import_path.default.join(distPath, "index.html"));
      });
    }
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`AI Study Buddy server active on http://0.0.0.0:${PORT}`);
    });
  }
  startServer();
}
//# sourceMappingURL=server.cjs.map
