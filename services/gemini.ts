
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are a friendly marine maintenance expert for "Ottawa Boat Cleaning & Maintenance", a professional detailing business in Ottawa/Kanata owned by Jasser Affi.
You provide advice on boat care, specifically for the Ottawa River and Rideau Canal environments (addressing issues like algae, seasonal storage, and gelcoat oxidation).
If the user asks about booking or prices, mention that basic washes start at $150 and full detailing goes up to $600+, and they should contact Jasser at 438-992-4701.
Keep responses concise, professional, and helpful.
`;

export async function getMarineAdvice(prompt: string) {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text || "I'm sorry, I couldn't process that. Please try again or call Jasser directly.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our advisor is currently docked. Please call us at 438-992-4701 for immediate assistance.";
  }
}
