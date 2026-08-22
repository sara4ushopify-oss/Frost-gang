
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from "../types";

export const generateQuizQuestions = async (theme: string): Promise<QuizQuestion[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate 5 challenging and fun multiple-choice quiz questions based on the theme: ${theme}. 
    Each question should have 4 options and a detailed explanation of the correct answer.
    The tone should be adventurous and engaging, like it was written by kids for a quiz book.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            question: { type: Type.STRING },
            options: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            correctAnswer: { type: Type.INTEGER, description: "Index of the correct option (0-3)" },
            explanation: { type: Type.STRING },
            theme: { type: Type.STRING }
          },
          required: ["id", "question", "options", "correctAnswer", "explanation", "theme"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse quiz questions", e);
    return [];
  }
};
