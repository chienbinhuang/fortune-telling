import { GoogleGenAI, Type } from "@google/genai";
import { UserData, FortuneResult } from "../types";

const fortuneSchema = {
  type: Type.OBJECT,
  properties: {
    fortuneLevel: { 
      type: Type.STRING, 
      description: "The luck level, e.g., 大吉, 中吉, 小吉, 末吉, 上上" 
    },
    number: { 
      type: Type.STRING, 
      description: "The fortune stick number, e.g., 第六籤, 第二十八籤" 
    },
    title: { 
      type: Type.STRING, 
      description: "A 4-character idiom title for the fortune, e.g., 鳳鳴朝陽" 
    },
    poem: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING }, 
      description: "A traditional Chinese poem consisting of exactly 4 lines, each line having 5 or 7 characters." 
    },
    meaning: { 
      type: Type.STRING, 
      description: "A poetic but understandable explanation of the fortune's meaning." 
    },
    loveAdvice: { 
      type: Type.STRING, 
      description: "Short, specific advice regarding love/relationships (max 10 chars)." 
    },
    careerAdvice: { 
      type: Type.STRING, 
      description: "Short, specific advice regarding career/work (max 10 chars)." 
    },
    wealthAdvice: { 
      type: Type.STRING, 
      description: "Short, specific advice regarding money/wealth (max 10 chars)." 
    },
  },
  required: ["fortuneLevel", "number", "title", "poem", "meaning", "loveAdvice", "careerAdvice", "wealthAdvice"],
};

export const generateFortune = async (userData: UserData, apiKey: string): Promise<FortuneResult> => {
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: apiKey });

  const prompt = `
    Role: You are a wise and mystical Traditional Chinese Temple Fortune Teller.
    Task: Generate a fortune stick result (靈籤) for a believer.
    
    User Context:
    - Birth Date: ${userData.birthDate}
    - Birth Time Code: ${userData.birthTime} (Zodiac Hour)
    - Asking about: ${userData.category || 'General'}

    Requirements:
    1. Create a traditional 4-line poem (5 or 7 chars per line). It should sound classical.
    2. Provide a 'Fortune Level' (e.g., Great Luck, Medium Luck).
    3. Provide specific, concise advice for Love, Career, and Wealth (even if they asked for one specific thing, provide all three for the dashboard).
    4. The tone should be elegant, encouraging, but honest.
    5. Output MUST be Traditional Chinese (繁體中文).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: fortuneSchema,
        temperature: 1.1, // Slightly higher for creative variety
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as FortuneResult;
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback data in case of error to prevent app crash
    return {
      fortuneLevel: "平安",
      number: "第一籤",
      title: "靜心修身",
      poem: [
        "心誠則靈事可成",
        "雲開霧散見月明",
        "寬心且待好時節",
        "自有貴人來相迎"
      ],
      meaning: "暫時未能連線至神明（網絡錯誤或 API Key 無效），請檢查設定後再試。",
      loveAdvice: "順其自然",
      careerAdvice: "持之以恆",
      wealthAdvice: "積少成多"
    };
  }
};