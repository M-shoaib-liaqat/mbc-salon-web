
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  }

  async getStyleSuggestion(userPreferences: string, base64Image?: string) {
    const model = 'gemini-3-flash-preview';
    
    const parts: any[] = [
      { text: `Du bist ein professioneller Style-Berater bei MBC Friseur. Basierend auf den Wünschen des Kunden: "${userPreferences}", schlage 3 passende Frisuren oder Behandlungen vor, die wir in unserem Salon anbieten. Antworte in elegantem Deutsch.` }
    ];

    if (base64Image) {
      parts.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: base64Image
        }
      });
      parts[0].text += " Analysiere auch die Gesichtsform des Kunden auf dem Foto für bessere Vorschläge.";
    }

    try {
      const response = await this.ai.models.generateContent({
        model,
        contents: { parts },
        config: {
          temperature: 0.7,
          topP: 0.9,
        }
      });

      return response.text || "Entschuldigung, ich konnte keine Empfehlung generieren. Bitte versuchen Sie es erneut.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Es gab ein Problem bei der Verbindung zum KI-Berater.";
    }
  }
}

export const geminiService = new GeminiService();
