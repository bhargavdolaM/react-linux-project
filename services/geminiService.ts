import { GoogleGenAI } from "@google/genai";
import type { Process } from '../types';

// Initialize the client inside the function so we pick up the inlined Vite env at module runtime
// and avoid top-level initialization errors when the API key is missing or the SDK expects a
// Node environment.
export const analyzeProcessWithGemini = async (processInfo: Process): Promise<string> => {
  // Read the Gemini API key from Vite inlined env var. Do NOT log the key itself.
  const apiKey = (import.meta as any).env?.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    console.warn("Gemini API key not configured. The 'analyze' command is unavailable.");
    return Promise.resolve("Error: Gemini API key not configured. The 'analyze' command is unavailable.");
  }

  // Create the SDK client here so it uses the current env value and only when needed.
  const ai = new GoogleGenAI({ apiKey });

  try {
    const prompt = `
      You are an expert Linux systems administrator. Analyze the following process data and provide a brief, insightful summary.
      - Process Name: ${processInfo.command}
      - PID: ${processInfo.pid}
      - User: ${processInfo.user}
      - CPU Usage: ${processInfo.cpu.toFixed(1)}%
      - Memory Usage: ${processInfo.mem.toFixed(1)}%

      Based on this information:
      1. Briefly explain what this process likely does.
      2. Comment on its resource usage. Is it typical, high, or low for such a process?
      3. Suggest one potential troubleshooting step if this process were causing issues (e.g., high CPU).

      Format your response as concise, easy-to-read markdown.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Error: Could not get analysis from Gemini API. Check the console for details.";
  }
};
