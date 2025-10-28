import { GoogleGenAI } from "@google/genai";

// Fix: Per @google/genai guidelines, the API key is expected to be available in `process.env.API_KEY`.
// The application should not handle cases where it's missing, so the API key check and mock logic have been removed.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export async function getRecyclingTip(): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      // Fix: Per @google/genai guidelines, simplifying the 'contents' parameter to a string for this use case.
      contents: "Gere uma dica de reciclagem curta, divertida e educativa em português do Brasil, com no máximo 25 palavras. A dica deve ser otimista e fácil de entender por crianças e adultos. Retorne apenas a dica em texto simples, sem aspas ou qualquer outra formatação.",
    });

    const tip = response.text.trim();
    if (!tip) {
      throw new Error("Empty response from API");
    }
    return tip;
  } catch (error) {
    console.error("Error fetching tip from Gemini API:", error);
    throw error;
  }
}