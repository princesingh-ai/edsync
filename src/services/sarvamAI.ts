const SARVAM_API_KEY: string = "sk_h52hbuo5_TeIQGa1LURhtYtTcNAFxDJZF";

export interface AIRequestPayload {
  message: string;
  course?: string;
  questionType?: string;
}

export const generateAIResponse = async (payload: AIRequestPayload): Promise<string> => {
  if (SARVAM_API_KEY === "PASTE_API_KEY_HERE" || !SARVAM_API_KEY) {
    throw new Error("API key not configured");
  }

  try {
    const response = await fetch("https://api.sarvam.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-subscription-key": SARVAM_API_KEY,
        "Authorization": `Bearer ${SARVAM_API_KEY}`,
      },
      body: JSON.stringify({
        model: "sarvam-105b",
        temperature: 0.7,
        reasoning_effort: "high",
        messages: [
          { role: "system", content: "You are a helpful AI study assistant. Explain concepts clearly, step-by-step, using bullet points or short summaries where appropriate." },
          { 
            role: "user", 
            content: `Context: Course - ${payload.course || 'General'}, Type - ${payload.questionType || 'General'}\n\nQuestion: ${payload.message}` 
          }
        ]
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`API Error (${response.status}):`, errorText);
      throw new Error(`API returned ${response.status}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || "No response generated.";
  } catch (error) {
    console.error("AI Service Error:", error);
    throw error;
  }
};

