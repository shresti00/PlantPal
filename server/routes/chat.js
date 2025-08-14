import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { API_KEY } from "../config.js"; // Import the key from config.js

const router = express.Router();

// The key is now guaranteed to be loaded
const genAI = new GoogleGenerativeAI(API_KEY);

router.post("/", async (req, res) => {
  // ... (rest of your chat.js code remains the same)
  const { question, prediction } = req.body;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `
      The plant disease detected is: ${prediction.predicted_class}
      Confidence: ${(prediction.confidence * 100).toFixed(2)}%

      Question: ${question}

      Give a step-by-step solution for a lay-man user in simple bulletin easy to read way.
    `;

    const result = await model.generateContent(prompt);
    res.json({ answer: result.response.text() });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Chatbot error" });
  }
});

export default router;