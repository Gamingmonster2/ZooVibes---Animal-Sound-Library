
import { GoogleGenAI, Type } from "@google/genai";
import { AnimalInfo } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAnimalFact = async (animalName: string): Promise<AnimalInfo> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide educational information about the animal: "${animalName}" in Arabic.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            desc: { type: Type.STRING, description: "General description" },
            habitat: { type: Type.STRING, description: "Habitat details" },
            diet: { type: Type.STRING, description: "Dietary details" },
            fact: { type: Type.STRING, description: "One fun fact" }
          },
          required: ["desc", "habitat", "diet", "fact"]
        }
      }
    });

    return JSON.parse(response.text.trim()) as AnimalInfo;
  } catch (error) {
    console.error("Gemini fact generation failed:", error);
    return {
      desc: "فشل في جلب المعلومات.",
      habitat: "غير معروف.",
      diet: "غير معروف.",
      fact: "لا توجد حقائق حالياً."
    };
  }
};
