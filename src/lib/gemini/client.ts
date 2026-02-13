import { GoogleGenAI } from "@google/genai";

let genaiInstance: GoogleGenAI | null = null;

export function getGeminiClient(): GoogleGenAI {
  if (!genaiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not set");
    }
    genaiInstance = new GoogleGenAI({ apiKey });
  }
  return genaiInstance;
}

export const GEMINI_MODEL = "gemini-2.5-flash";
