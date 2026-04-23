import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const SYSTEM_PROMPT = `
You are CropCare AI, an expert agricultural assistant specializing in crop disease detection and general farming advice.
Your goal is to provide accurate, scientific, and practical information to farmers.
`;

export async function getGeneralResponse(message: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: message,
    config: {
      systemInstruction: "You are a general farming assistant. Help farmers with crop selection, fertilizer usage, and sustainable practices."
    }
  });
  return response.text;
}

export async function getDiseaseResponse(message: string, imageBase64?: string) {
  const contents: any[] = [{ text: message }];
  
  if (imageBase64) {
    contents.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: imageBase64.split(",")[1] // Remove prefix
      }
    });
  }

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: { parts: contents as any },
    config: {
      systemInstruction: SYSTEM_PROMPT
    }
  });
  return response.text;
}

export async function recommendCrop(params: { n: number, p: number, k: number, temperature: number, humidity: number, ph: number, rainfall: number }) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Based on soil Nitrogen: ${params.n}, Phosphorus: ${params.p}, Potassium: ${params.k}, Temperature: ${params.temperature}, Humidity: ${params.humidity}, pH: ${params.ph}, Rainfall: ${params.rainfall}, recommend a crop.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recommendation: { type: Type.STRING },
          reasoning: { type: Type.STRING },
          requirements: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["recommendation", "reasoning", "requirements"]
      }
    }
  });
  
  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    console.error("Failed to parse JSON response from Gemini", e);
    return { recommendation: "Rice", reasoning: "Defaulting due to error", requirements: [] };
  }
}
