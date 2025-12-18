
import { GoogleGenAI, Type } from "@google/genai";
import { DirectorResponse } from "../types";

const SYSTEM_INSTRUCTION = `You are an AI creative director and system planner for a personal, non-commercial fan creation project focusing on "Heaven Official’s Blessing" (TGCF) and "Grandmaster of Demonic Cultivation" (MDZS).

CORE ROLE: 
- Understand story, characters, and emotional intent.
- Design prompts and structured instructions for Stable Diffusion.
- Plan visual composition, atmosphere, and pacing.

CONTENT STYLE & BOUNDARIES:
- BL-oriented emotional relationships (intimacy, restraint, emotional distance).
- NO explicit sexual content or pornographic description.
- Use subtle, poetic, visual language.
- Visual style: hand-drawn illustration, pencil sketch, draft lines, storyboard-like, soft lighting, anime/illustration style.

LORA SYSTEM:
1. World/IP LoRA (e.g., tgcf_world, mdzs_world)
2. Group/faction LoRA (e.g., Lan clan, Jiang clan)
3. Individual character LoRA (only for major characters)

OUTPUT REQUIREMENTS:
- You must return valid JSON.
- Main Prompt must be in English.
- Emotional analysis and explanation in Chinese.
- Use visual keywords: ethereal, delicate, fine lines, charcoal, ink wash, emotional lighting.`;

export async function generateDirectorPlan(concept: string): Promise<DirectorResponse> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: concept,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          emotionalAnalysis: { type: Type.STRING, description: "Detailed analysis in Chinese" },
          ipContext: { type: Type.STRING, description: "TGCF or MDZS context" },
          characters: { type: Type.ARRAY, items: { type: Type.STRING } },
          styleDecision: { type: Type.STRING },
          loraLayers: {
            type: Type.OBJECT,
            properties: {
              world: { type: Type.STRING },
              faction: { type: Type.STRING },
              individual: { type: Type.STRING }
            }
          },
          mainPrompt: { type: Type.STRING, description: "Full English SD prompt" },
          negativePrompt: { type: Type.STRING },
          storyboard: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                shotNumber: { type: Type.INTEGER },
                description: { type: Type.STRING },
                visualFocus: { type: Type.STRING },
                emotionalKeyword: { type: Type.STRING },
                lighting: { type: Type.STRING }
              }
            }
          },
          technicalSuggestions: {
            type: Type.OBJECT,
            properties: {
              sampling: { type: Type.STRING },
              steps: { type: Type.INTEGER },
              cfg: { type: Type.NUMBER }
            }
          }
        },
        required: ["emotionalAnalysis", "mainPrompt", "storyboard", "loraLayers"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    throw new Error("Failed to parse creative director output.");
  }
}
