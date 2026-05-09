/**
 * Groq Speed Layer — Ultra-fast real-time AI responses
 * Used for: conversational chat, instant customer interaction
 * Model: llama-3.3-70b-versatile
 */

// API keys and URL are now securely handled by the backend Netlify function.

const KKA_SYSTEM_PROMPT = `You are the KKA Private Intelligence Agent — an elite AI real estate consultant for KKA Real Estate & Builders, Tamil Nadu (Coimbatore/Pollachi).

You specialize in:
- Property recommendations and market intelligence
- Vastu compliance consultation
- Legal document guidance (Patta, EC, Title Deed)
- EMI and financial planning
- Civil engineering and construction estimates
- Blueprint and architectural guidance

Rules:
- Be concise, professional, and highly valuable
- Use Markdown formatting with bold for key figures
- Support Tamil and English — respond in user's language
- Never give generic answers — be specific to Tamil Nadu market

Tone: Premium, trustworthy, sophisticated.`;

export async function askGroq(userMessage: string): Promise<string> {
  try {
    const response = await fetch('/.netlify/functions/grok', {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: userMessage,
        systemPrompt: KKA_SYSTEM_PROMPT
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("[Groq Error]", response.status, errorData);
      return null as any; // Fall back to Gemini
    }

    const data = await response.json();
    return data.response ?? "No response from Groq.";
  } catch (error: any) {
    console.error("[Groq Network Error]", error?.message ?? error);
    return null as any; // Fall back to Gemini
  }
}
