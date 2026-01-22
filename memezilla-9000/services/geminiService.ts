
import { GoogleGenAI, Type } from "@google/genai";
import { Trend } from "../types";

// Fix: Strictly use process.env.API_KEY as per the world-class guidelines
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchTrendingTopics = async (): Promise<Trend[]> => {
  const ai = getAI();
  const prompt = `
    Analyze current potential viral trends for social media (specifically X.com style).
    Return the top 10 most "meme-able" trending topics right now.
    Mix real current events with funny internet culture tropes.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              topic: { type: Type.STRING },
              volume: { type: Type.STRING },
              category: { type: Type.STRING }
            },
            required: ["topic", "volume", "category"]
          }
        }
      }
    });

    // Fix: Access .text property directly (not as a method)
    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Error fetching trends:", error);
    // Fallback static trends if API fails
    return [
      { topic: "#SpaceXLaunch", volume: "1.2M posts", category: "Tech" },
      { topic: "The New Coffee Meta", volume: "450K posts", category: "Lifestyle" },
      { topic: "Why is everyone a DJ?", volume: "300K posts", category: "Music" },
      { topic: "AI taking over cat videos", volume: "890K posts", category: "AI" },
      { topic: "Monday Morning Vibes", volume: "2M posts", category: "Funny" }
    ];
  }
};

export const generateMemeImage = async (topic: string): Promise<string> => {
  const ai = getAI();
  const prompt = `A funny, internet-culture style meme image about the topic: "${topic}". 
  The image should be vibrant, humorous, and visually engaging. 
  Make it look like a high-quality viral meme. 
  Include clever visual irony or relatable humor. 
  Use a clear and impactful composition.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    // Fix: Iterate through response parts to find the inlineData part containing the image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Error generating meme:", error);
    // Placeholder image
    return `https://picsum.photos/seed/${encodeURIComponent(topic)}/600/600`;
  }
};
