import { GoogleGenerativeAI } from "@google/generative-ai";
import { logger } from "../utils/logger";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export interface AIRequest {
  prompt: string;
  context?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface AIResponse {
  response: string;
  tokens: number;
}

export class GeminiAIService {
  private model = genAI.getGenerativeModel({ model: "gemini-pro" });

  async generateResponse(request: AIRequest): Promise<AIResponse> {
    try {
      const fullPrompt = request.context
        ? `Context: ${request.context}\n\nQuestion: ${request.prompt}`
        : request.prompt;

      const generationConfig = {
        temperature: request.temperature || 0.7,
        maxOutputTokens: request.maxTokens || 1000,
      };

      const result = await this.model.generateContent({
        contents: [{ role: "user", parts: [{ text: fullPrompt }] }],
        generationConfig,
      });

      const response = result.response;
      const text = response.text();

      logger.info("Gemini AI response generated", { prompt: request.prompt });

      return {
        response: text,
        tokens: text.split(" ").length,
      };
    } catch (error) {
      logger.error("Gemini AI error", error);
      throw error;
    }
  }

  async askLegalQuestion(question: string): Promise<string> {
    const response = await this.generateResponse({
      prompt: question,
      context:
        "You are an expert legal advisor. Provide accurate and helpful legal information.",
      temperature: 0.5,
      maxTokens: 1500,
    });
    return response.response;
  }

  async analyzeDocument(text: string): Promise<string> {
    const response = await this.generateResponse({
      prompt: `Tahlil qiling va quyidagilarni belgilang:\n1. Asosiy nuqtalar\n2. Muhim shartlar\n3. Mumkin bo'lgan xطarlar\n\nDocument:\n${text}`,
      context:
        "You are a legal document analyzer. Analyze this legal document carefully.",
      temperature: 0.3,
      maxTokens: 2000,
    });
    return response.response;
  }

  async generateContractSuggestion(
    contractType: string,
    details: string,
  ): Promise<string> {
    const response = await this.generateResponse({
      prompt: `${contractType} kontrakti uchun quyidagi tafsilotlar bo'yicha taklif bering:\n${details}`,
      context: `You are a legal contract specialist. Generate suggestions for a ${contractType} contract.`,
      temperature: 0.6,
      maxTokens: 2500,
    });
    return response.response;
  }

  async chat(
    message: string,
    conversationHistory: Array<{ role: string; content: string }>,
  ): Promise<string> {
    try {
      const contents = [
        ...conversationHistory.map((msg) => ({
          role: msg.role as "user" | "model",
          parts: [{ text: msg.content }],
        })),
        { role: "user" as const, parts: [{ text: message }] },
      ];

      const result = await this.model.generateContent({
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1000,
        },
      });

      return result.response.text();
    } catch (error) {
      logger.error("Gemini chat error", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiAIService();
