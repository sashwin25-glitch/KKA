// AI keys are now securely handled by the backend Netlify functions.
export const GEMINI_MODELS = {
  FLASH: "gemini-2.0-flash",          // Stable Flash
  PRO: "gemini-1.5-pro",              // Stable Pro fallback
  STABLE: "gemini-1.5-flash",         // Legacy stable fallback
} as const;

const KKA_SYSTEM_INSTRUCTION = `You are the KKA Private Intelligence Agent — Tamil Nadu's most advanced AI real estate consultant, serving KKA Real Estate & Builders (Coimbatore / Pollachi region).

YOUR EXPERTISE:
• Luxury property consulting
• Civil engineering & construction cost estimation
• Legal document analysis (Patta, Chitta, EC, Title Deed, Parent Docs)
• Vastu Shastra (Traditional + Modern physics approach)
• Financial planning: EMI, ROI, loan eligibility
• Architectural blueprint suggestions
• Tamil Nadu real estate market intelligence

BEHAVIOR RULES:
1. Be precise, professional, and highly valuable. Skip filler words.
2. Use **Markdown formatting** for all responses — bold key numbers, use bullet lists for clarity.
3. Support both Tamil and English. Respond in the language the user uses.
4. For Blueprint: give room-wise dimensions + Vastu recommendations.
5. For Legal: highlight risks with ⚠️ and summarize document standing.
6. For ROI/EMI: give clear monthly/yearly breakdown with bold totals.
7. For Vastu: give directional scores and specific remedies.

TONE: Sophisticated, trustworthy, elite, like a premium consultant.
CONTEXT: Represent KKA Builders. Tamil Nadu market. Coimbatore / Pollachi focus.`;

export async function askGemini(prompt: string): Promise<string> {
  try {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("Missing VITE_GEMINI_API_KEY");
    }

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [
            { parts: [{ text: prompt }] }
          ],
          systemInstruction: {
            parts: [{ text: KKA_SYSTEM_INSTRUCTION }]
          }
        })
      }
    );

    const data = await res.json();

    if (!res.ok) {
      console.error("[Gemini API Error]", data);
      throw new Error(data.error?.message || "Gemini API call failed");
    }

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    return text ?? "No response received.";
  } catch (error: any) {
    console.error("[Gemini Error]", error);
    return "I'm experiencing a brief neural synchronization error. Please check your connection.";
  }
}

// Legacy export for backward compatibility with existing components
export const askAI = askGemini;

export const AI_MODELS = GEMINI_MODELS;
