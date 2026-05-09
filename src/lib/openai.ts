/**
 * OpenAI Intelligence Layer
 * Used for: legal analysis, financial reasoning, image generation
 * Models: gpt-4.1-mini (text), gpt-image-1 (image)
 */

// API keys and URL are now securely handled by the backend Netlify function.

const KKA_LEGAL_SYSTEM_PROMPT = `You are an elite legal and financial analyst for KKA Real Estate & Builders, Tamil Nadu.

Specializations:
- Tamil Nadu property law: Patta, Chitta, EC, Title Deed, Parent Documents, A-Register, FMB
- Legal document risk assessment with clear warnings
- Home loan and investment analysis
- EMI calculations and ROI projections

Format responses with:
- Clear section headers using **bold**
- Risk warnings marked with ⚠️
- Numerical data in structured format
- Actionable recommendations

Be precise, thorough, and professional. Tamil Nadu real estate context.`;

export async function askOpenAI(
  userMessage: string,
  systemPrompt: string = KKA_LEGAL_SYSTEM_PROMPT
): Promise<string> {
  try {
    const response = await fetch('/.netlify/functions/openai', {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        type: "text",
        prompt: userMessage,
        systemPrompt: systemPrompt
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("[OpenAI Error]", response.status, errorData);
      return null as any;
    }

    const data = await response.json();
    return data.response ?? "No response from OpenAI.";
  } catch (error: any) {
    console.error("[OpenAI Network Error]", error?.message ?? error);
    return null as any;
  }
}

export interface GeneratedImage {
  url: string;
  revisedPrompt?: string;
}

export async function generateArchitecturalImage(
  prompt: string
): Promise<GeneratedImage | null> {
  try {
    const response = await fetch('/.netlify/functions/openai', {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        type: "image",
        prompt: prompt
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("[OpenAI Image Error]", response.status, errorData);
      return null;
    }

    const data = await response.json();
    if (!data.url) return null;

    return {
      url: data.url,
      revisedPrompt: data.revisedPrompt,
    };
  } catch (error: any) {
    console.error("[OpenAI Image Network Error]", error?.message ?? error);
    return null;
  }
}
