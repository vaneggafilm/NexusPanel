import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const LOG_ANALYSIS_MODEL = 'gemini-2.5-flash';
const TERMINAL_ASSISTANT_MODEL = 'gemini-2.5-flash';

export const analyzeLogEntry = async (logMessage: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: LOG_ANALYSIS_MODEL,
      contents: `You are an expert Linux System Administrator. Analyze the following log entry. 
      Provide a concise explanation of what it means and suggest 1 specific action to fix or investigate it. 
      Keep the response under 50 words.
      
      Log: "${logMessage}"`,
    });
    return response.text || "Could not analyze log.";
  } catch (error) {
    console.error("Gemini Log Analysis Error:", error);
    return "Error connecting to AI service.";
  }
};

export const generateTerminalCommand = async (userPrompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: TERMINAL_ASSISTANT_MODEL,
      contents: `You are a helpful Linux Terminal Assistant. Translate the user's natural language request into a valid executable Linux bash command. 
      
      User Request: "${userPrompt}"
      
      Rules:
      1. Return ONLY the command code. 
      2. Do not use markdown blocks. 
      3. Do not add explanations.
      4. If the request is dangerous (like rm -rf /), warn the user in a comment starting with #`,
    });
    return response.text?.trim() || "# Could not generate command";
  } catch (error) {
    console.error("Gemini Terminal Error:", error);
    return "# Error generating command";
  }
};

export const explainSystemStatus = async (stats: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `You are a system monitor. Given these metrics: ${stats}. 
            Is the system healthy? Reply in 1 short sentence.`
        });
        return response.text || "Status unknown.";
    } catch (e) {
        return "System monitoring active.";
    }
}
