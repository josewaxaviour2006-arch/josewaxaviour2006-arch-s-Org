import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface SmartSearchDetails {
  bloodGroup: string;
  location: string;
}

export async function extractSearchDetails(query: string): Promise<SmartSearchDetails | null> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Extract the blood group and location from this search query: "${query}". 
      If blood group is mentioned (e.g., O+, A-, AB positive), normalize it to the standard format (e.g., O+, A-, AB+).
      If location is mentioned, extract the city or area name.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bloodGroup: {
              type: Type.STRING,
              description: "The normalized blood group (e.g., O+, A-, AB+). Use 'All' if not specified.",
            },
            location: {
              type: Type.STRING,
              description: "The extracted location name. Use an empty string if not specified.",
            },
          },
          required: ["bloodGroup", "location"],
        },
      },
    });

    const text = response.text;
    if (!text) return null;
    
    return JSON.parse(text.trim()) as SmartSearchDetails;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
}
