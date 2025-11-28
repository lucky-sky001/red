import { GoogleGenAI, Type } from "@google/genai";
import { TimelineResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchKMTHistory = async (): Promise<TimelineResponse> => {
  const modelId = "gemini-2.5-flash";
  
  const systemInstruction = `
    You are a historian specializing in Modern Chinese History. 
    Provide a structured historical timeline of the Kuomintang (KMT) / Chinese Nationalist Party.
    The tone should be objective, formal, and historically accurate.
    
    LANGUAGE RULES:
    1. TITLES (eraName, title): MUST be in Traditional Chinese (繁體中文).
    2. CONTENT (description, details): MUST be in Simplified Chinese (简体中文).
    
    Divide the history into distinct eras from the Revive China Society (Xingzhonghui) to the present day.
  `;

  const prompt = `
    請生成一份關於中國國民黨（KMT）歷史演變的詳細時間軸。
    
    嚴格遵守語言規則：
    - 標題保留繁體中文。
    - 描述與細節轉換為簡體中文。
    
    請包含以下時期（如果適用）：
    1. 建黨時期 (興中會/同盟會)
    2. 討袁與護法
    3. 北伐與訓政
    4. 抗日戰爭
    5. 國共內戰
    6. 遷台初期與戒嚴
    7. 經濟奇蹟與建設
    8. 民主化轉型
    9. 政黨輪替與現代
    
    對於每個時期，請提供：
    - 時期名稱 (eraName)
    - 年份範圍 (years)
    - 主要標題 (title)
    - 簡短描述 (description - 50字以內)
    - 詳細重點 (details - 3到5點關鍵事件或政策)
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            history: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  eraName: { type: Type.STRING },
                  years: { type: Type.STRING },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  details: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  }
                },
                required: ["id", "eraName", "years", "title", "description", "details"]
              }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini");
    }

    return JSON.parse(text) as TimelineResponse;
  } catch (error) {
    console.error("Error fetching history:", error);
    throw error;
  }
};