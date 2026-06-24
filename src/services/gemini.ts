import { GoogleGenAI } from "@google/genai";
import { buildSystemPrompt, buildUserPrompt } from "@/utils/buildPrompt";
import {
  extractJsonFromText,
  parseValidatedAIResponse,
  type ValidatedAIResponse,
} from "@/utils/parseQuestions";

/**
 * Calls the Gemini API to generate interview questions for the given job title.
 * Throws a descriptive error on failure.
 */
export async function generateInterviewQuestions(
  jobTitle: string
): Promise<ValidatedAIResponse> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("Server configuration error. Please try again later.");
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL ?? "gemini-3.1-flash-lite",
      contents: buildUserPrompt(jobTitle),
      config: {
        systemInstruction: buildSystemPrompt(),
        temperature: 0.7,
        topP: 0.9,
        maxOutputTokens: 2048,
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            isValidRole: { type: "BOOLEAN" },
            invalidRoleReason: { type: "STRING" },
            alternativeSuggestions: {
              type: "ARRAY",
              items: { type: "STRING" },
            },
            questions: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  category: { type: "STRING" },
                  question: { type: "STRING" },
                  rationale: { type: "STRING" },
                  evaluationCriteria: { type: "STRING" },
                },
                required: ["category", "question", "rationale", "evaluationCriteria"],
              },
            },
          },
          required: ["isValidRole", "invalidRoleReason", "alternativeSuggestions", "questions"],
        },
      },
    });

    const rawText = response.text;

    if (!rawText) {
      throw new Error("No response received from the AI service.");
    }

    const parsed = extractJsonFromText(rawText);
    return parseValidatedAIResponse(parsed);
  } catch (error: unknown) {
    // Gracefully handle specific API errors
    const message = error instanceof Error ? error.message : "";
    if (message.includes("429") || message.includes("Quota")) {
      throw new Error("Rate limit reached. Please wait a moment and try again.");
    }
    if (message.includes("500") || message.includes("unavailable")) {
      throw new Error("The AI service is temporarily unavailable. Please try again.");
    }
    throw new Error(error instanceof Error ? error.message : "Failed to generate questions. Please try again.");
  }
}

