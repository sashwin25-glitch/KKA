/**
 * AI Router — Routes requests to the optimal AI model based on task type
 * 
 * BROWSER CORS NOTE:
 * Groq and OpenAI REST APIs block browser requests via CORS.
 * The @google/genai SDK handles CORS natively.
 * Therefore ALL chat/reasoning routes go through Gemini.
 * 
 * OpenAI image generation is attempted but falls back gracefully if CORS blocked.
 * 
 * Model Selection:
 * - All text tasks → Gemini 2.5 Flash (with stable fallback)
 * - Image generation → OpenAI gpt-image-1 (if billing enabled)
 */

import { askGemini } from "./gemini";
import { generateArchitecturalImage, type GeneratedImage } from "./openai";

export type AITaskType =
  | "chat"
  | "legal"
  | "financial"
  | "blueprint"
  | "vastu"
  | "construction"
  | "image"
  | "general";

/** Task-specific system prompt prefixes injected into Gemini */
const TASK_PREFIXES: Record<AITaskType, string> = {
  chat: "",
  general: "",
  legal: "You are analyzing this as a real estate legal expert. Highlight risks with ⚠️. Focus on Tamil Nadu property law.\n\n",
  financial: "You are a financial analyst. Provide precise EMI, ROI, and investment breakdowns with bold numbers.\n\n",
  blueprint: "You are an architect and Vastu expert. Provide room-by-room layout recommendations with measurements.\n\n",
  vastu: "You are a Vastu Shastra expert. Provide directional scoring, remedies, and specific placement advice.\n\n",
  construction: "You are a civil engineer. Provide construction cost estimates, material quantities, and structural recommendations.\n\n",
  image: "",
};

/**
 * Main routing function — all text goes to Gemini with task-specific prompting
 */
export async function routeToAI(
  prompt: string,
  taskType: AITaskType = "chat"
): Promise<string> {
  const prefix = TASK_PREFIXES[taskType] || "";
  const fullPrompt = prefix + prompt;
  return await askGemini(fullPrompt);
}

/**
 * Maps service modal types to AI task types
 */
export function getTaskType(serviceType: string): AITaskType {
  const mapping: Record<string, AITaskType> = {
    "Blueprint Maker": "blueprint",
    "Vastu Analysis": "vastu",
    "Document Audit": "legal",
    "Document Analysis": "legal",
    "Investment ROI": "financial",
    "Loan Calculator": "financial",
    "Structural Check": "construction",
  };
  return mapping[serviceType] ?? "chat";
}

/**
 * Generate architectural image via OpenAI gpt-image-1
 * Falls back gracefully if unavailable (CORS / no billing)
 */
export async function generatePropertyImage(
  description: string
): Promise<GeneratedImage | null> {
  return generateArchitecturalImage(description);
}
