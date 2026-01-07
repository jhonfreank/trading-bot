
import { GoogleGenAI, Type } from "@google/genai";
import { AssetPrediction, Timeframe } from "../types";
import { OTC_ASSETS } from "../constants";

// Initialize GoogleGenAI strictly using process.env.API_KEY as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function fetchAllPredictions(timeframe: Timeframe): Promise<AssetPrediction[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Perform a professional technical analysis for the following Quotex OTC assets strictly for a 5-minute (M5) timeframe. 
      Predict the likely candle direction (UP or DOWN) for the next 5-minute interval based on simulated OTC market momentum, RSI, and Price Action patterns.
      
      Assets: ${OTC_ASSETS.join(", ")}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              assetName: { type: Type.STRING },
              prediction: { 
                type: Type.STRING,
                description: "Must be UP or DOWN"
              },
              confidence: { 
                type: Type.NUMBER,
                description: "A value between 75 and 99.5 representing probability percentage"
              },
              trend: { 
                type: Type.STRING,
                description: "Market trend description: Bullish, Bearish, or Sideways"
              }
            },
            required: ["assetName", "prediction", "confidence", "trend"]
          }
        }
      }
    });

    // Access .text property directly (not as a method) as per guidelines
    const text = response.text;
    const result = JSON.parse(text || "[]");
    return result.map((p: any) => ({
      ...p,
      lastUpdated: new Date().toLocaleTimeString()
    }));
  } catch (error) {
    console.error("Error fetching predictions from Gemini:", error);
    return [];
  }
}
