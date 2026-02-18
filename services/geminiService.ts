
import { GoogleGenAI, Type } from "@google/genai";
import { Scenario, Threat } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateScenario = async (): Promise<{
  title: string;
  category: string;
  description: string;
  strength: { title: string; description: string };
  weakness: { title: string; description: string };
  opportunity: { title: string; description: string };
  target: { title: string; description: string };
}> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: "สร้างโจทย์ปัญหาทางเทคนิคหรือธุรกิจสำหรับทีมซอฟต์แวร์ดีเวลลอปเมนท์ (Software Development Team) 1 โจทย์ โดยระบุ หมวดหมู่ (เช่น Security, Infra, DevOps), จุดแข็ง (Strength), จุดอ่อน (Weakness), โอกาส (Opportunity) และ เป้าหมาย (Target) โดยแต่ละข้อต้องมีทั้งหัวข้อสั้นๆ และคำอธิบายรายละเอียดที่ชัดเจน",
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "หัวข้อสถานการณ์" },
          category: { type: Type.STRING, description: "หมวดหมู่ของปัญหา" },
          description: { type: Type.STRING, description: "รายละเอียดสถานการณ์เชิงลึก" },
          strength: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING }
            },
            required: ["title", "description"]
          },
          weakness: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING }
            },
            required: ["title", "description"]
          },
          opportunity: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING }
            },
            required: ["title", "description"]
          },
          target: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING }
            },
            required: ["title", "description"]
          }
        },
        required: ["title", "category", "description", "strength", "weakness", "opportunity", "target"]
      }
    }
  });

  return JSON.parse(response.text.trim());
};

export const generateThreat = async (scenario: Scenario): Promise<Threat> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `จากสถานการณ์: "${scenario.title}" และเป้าหมาย: "${scenario.targets[0].title}" ให้สร้าง "อุปสรรคที่ไม่คาดคิด" (Threat) 1 อย่างที่สมจริงและรุนแรง โดยระบุชื่ออุปสรรค รายละเอียดเหตุการณ์ และผลกระทบเชิงเทคนิค/ธุรกิจ`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "ชื่ออุปสรรค" },
          description: { type: Type.STRING, description: "รายละเอียดสิ่งที่เกิดขึ้นแบบละเอียด" },
          impact: { type: Type.STRING, description: "ผลกระทบต่อแผนงานและทรัพยากร" }
        },
        required: ["title", "description", "impact"]
      }
    }
  });

  return JSON.parse(response.text.trim());
};
