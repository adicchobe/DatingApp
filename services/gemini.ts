
import { GoogleGenAI, Type } from "@google/genai";
import { DateSuggestion } from "../types";

export const getIcebreaker = async (profileName: string, interests: string[]) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a witty, culturally relevant Indian icebreaker for someone named ${profileName} who likes ${interests.join(', ')}. Make it sound natural, maybe use a bit of Hinglish.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Hey! I see we share some interests. How's your day going?";
  }
};

export const suggestDatesInIndia = async (city: string, userInterests: string[]): Promise<DateSuggestion[]> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    // Use gemini-2.5-flash-preview as it is a valid 2.5 series model supporting Maps tools
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-preview',
      contents: `Find 3 great first-date spots in ${city}, India that match interests like ${userInterests.join(', ')}. Focus on trendy cafes or unique activity spots.`,
      config: {
        tools: [{ googleMaps: {} }],
      }
    });

    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    // Filter out chunks that actually contain map data
    const suggestions: DateSuggestion[] = chunks
      .filter((chunk: any) => chunk.maps)
      .map((chunk: any) => ({
        title: chunk.maps?.title || "Great Spot",
        address: city,
        type: "Recommended Venue",
        uri: chunk.maps?.uri || "#",
        reason: `A popular spot in ${city} perfect for a ${userInterests[0] || 'date'}.`
      }))
      .slice(0, 3);

    // If no grounding chunks returned, return an empty array to be handled by the UI
    return suggestions;
  } catch (error) {
    console.error("Maps Grounding Error:", error);
    // Return empty array instead of crashing
    return [];
  }
};

export const getWingmanAdvice = async (chatHistory: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are an expert Indian dating coach (Wingman). Based on this chat history: "${chatHistory}", give the user 1 piece of actionable advice to move towards a real-life date. Keep it short and cheeky.`,
    });
    return response.text;
  } catch (error) {
    console.error("Wingman Error:", error);
    return "Keep the conversation flowing and try to find a common interest to meet up over!";
  }
};
