import { GoogleGenAI } from "@google/genai";
import { podcastPrompt } from "@/prompts/podcastPrompt";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is not set");
}

const ai = new GoogleGenAI({apiKey});

export const generateScript = async (articleContent: string) => {
    try {
        const prompt = podcastPrompt(articleContent);
        const response = await ai.models.generateContent({
            model: "gemini-2.0-flash",
            contents: prompt,
            config: {
            responseMimeType: "application/json",
            }
        });
        
        const rawResponse = response.candidates[0].content.parts[0].text;
       // console.log("Raw response:", rawResponse);
        
        // Clean the response - remove markdown code blocks
        const cleanedResponse = rawResponse
            .replace(/```json\s*/g, '')  
            .replace(/```\s*/g, '')      
            .trim();
        
       // console.log("Cleaned response:", cleanedResponse);
        
        const answer = JSON.parse(cleanedResponse);
       console.log("Parsed answer:", answer);
        return answer;
        
    } catch (error) {
        console.error('Gemini API error:', error);
        throw new Error('Failed to generate script');
    }
}

export default ai;
