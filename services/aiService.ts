
import { GoogleGenAI, Type } from "@google/genai";
import { AIModel, ComparisonResponse, QueryAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const AIService = {
  /**
   * Analyzes the query to determine the best model and category
   */
  async analyzeQuery(prompt: string): Promise<QueryAnalysis> {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze this prompt: "${prompt}". Categorize it and recommend which AI model (ChatGPT, Claude, Gemini, Grok) is technically best suited.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING, description: 'coding, creative, logical, or general' },
            recommendedModel: { type: Type.STRING, description: 'CHATGPT, CLAUDE, GEMINI, or GROK' },
            reason: { type: Type.STRING }
          },
          required: ['category', 'recommendedModel', 'reason']
        }
      }
    });

    try {
      return JSON.parse(response.text) as QueryAnalysis;
    } catch {
      return { category: 'general', recommendedModel: AIModel.GEMINI, reason: 'Default fallback' };
    }
  },

  /**
   * Simulates/Fetches responses for a comparison
   * In a real production app, this would call individual APIs. 
   * Here we use Gemini to "emulate" the different personalities and capabilities.
   */
  async compareModels(prompt: string): Promise<Record<string, ComparisonResponse>> {
    const modelsToCompare = [AIModel.CHATGPT, AIModel.CLAUDE, AIModel.GEMINI, AIModel.GROK];
    
    // We generate all in one prompt to save tokens and ensure cross-consistency for the demo
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Provide 4 distinct responses to this prompt: "${prompt}". 
      Each response should mimic a specific model: 
      1. ChatGPT: Accurate, polite, structured.
      2. Claude: Highly nuanced, ethical, detailed.
      3. Gemini: Informative, Google-integrated feel, clear.
      4. Grok: Witty, slightly rebellious, direct.
      Also provide metrics (0-10) for accuracy, depth, creativity, clarity and 2-3 specific strengths for each.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              model: { type: Type.STRING },
              text: { type: Type.STRING },
              metrics: {
                type: Type.OBJECT,
                properties: {
                  accuracy: { type: Type.NUMBER },
                  depth: { type: Type.NUMBER },
                  creativity: { type: Type.NUMBER },
                  clarity: { type: Type.NUMBER }
                }
              },
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['model', 'text', 'metrics', 'strengths']
          }
        }
      }
    });

    try {
      const data = JSON.parse(response.text);
      const results: Record<string, ComparisonResponse> = {};
      data.forEach((res: any) => {
        results[res.model] = res as ComparisonResponse;
      });
      return results;
    } catch (e) {
      console.error("Failed to parse comparison data", e);
      throw new Error("Comparison engine failed");
    }
  },

  /**
   * Synthesizes the best possible answer from multiple model outputs
   */
  async synthesizeBestAnswer(responses: Record<string, ComparisonResponse>): Promise<string> {
    const context = Object.entries(responses)
      .map(([model, data]) => `${model}: ${data.text}`)
      .join('\n\n---\n\n');

    const synthesis = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Act as a world-class AI Synthesizer. Review these 4 model responses and create the ULTIMATE "Best Answer". 
      Combine the accuracy of the best, the depth of the most detailed, and the clarity of the cleanest. 
      Output ONLY the final synthesized text.
      
      CONTEXT:
      ${context}`,
      config: {
        temperature: 0.3 // Low temperature for factual synthesis
      }
    });

    return synthesis.text || "Unable to synthesize answer.";
  },

  /**
   * Single model execution
   */
  async generateSingle(prompt: string, model: AIModel): Promise<string> {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Act as ${model}. Respond to: ${prompt}`,
    });
    return response.text || "No response generated.";
  }
};
