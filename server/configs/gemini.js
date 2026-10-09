import { GoogleGenAI } from "@google/genai";

let genAIInstance = null;

export const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured on the server. Please set GEMINI_API_KEY in server environment."
    );
  }

  if (!genAIInstance) {
    genAIInstance = new GoogleGenAI({ apiKey });
  }

  return genAIInstance;
};

export const getGeminiModel = () => {
  return process.env.GEMINI_MODEL || "gemini-2.5-flash";
};
