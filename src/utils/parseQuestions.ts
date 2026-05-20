import type { InterviewQuestion } from "@/types";

export interface ValidatedAIResponse {
  isValidRole: boolean;
  invalidRoleReason: string;
  alternativeSuggestions: string[];
  questions: InterviewQuestion[];
}

/**
 * Validates that a parsed value conforms to the InterviewQuestion shape.
 */
function isValidQuestion(value: unknown): value is InterviewQuestion {
  if (typeof value !== "object" || value === null) return false;
  const q = value as Record<string, unknown>;
  return (
    typeof q.category === "string" &&
    typeof q.question === "string" &&
    typeof q.rationale === "string" &&
    typeof q.evaluationCriteria === "string" &&
    q.category.trim().length > 0 &&
    q.question.trim().length > 0 &&
    q.rationale.trim().length > 0 &&
    q.evaluationCriteria.trim().length > 0
  );
}

/**
 * Parses and validates an array of interview questions from an unknown value.
 * Throws if the data is missing or malformed.
 */
export function parseInterviewQuestions(data: unknown): InterviewQuestion[] {
  if (!Array.isArray(data)) {
    throw new Error("Expected an array of questions.");
  }

  const questions = data.filter(isValidQuestion);

  if (questions.length === 0) {
    throw new Error("No valid questions were returned.");
  }

  return questions;
}

/**
 * Parses the validated AI response containing role validation.
 */
export function parseValidatedAIResponse(data: unknown): ValidatedAIResponse {
  if (typeof data !== "object" || data === null) {
    throw new Error("Expected a structured JSON response.");
  }

  const obj = data as Record<string, unknown>;

  // Detect plain array representation and wrap it
  if (Array.isArray(data)) {
    return {
      isValidRole: true,
      invalidRoleReason: "",
      alternativeSuggestions: [],
      questions: parseInterviewQuestions(data),
    };
  }

  const isValidRole = typeof obj.isValidRole === "boolean" ? obj.isValidRole : true;
  const invalidRoleReason = typeof obj.invalidRoleReason === "string" ? obj.invalidRoleReason : "";
  const alternativeSuggestions: string[] = Array.isArray(obj.alternativeSuggestions)
    ? obj.alternativeSuggestions.filter((item): item is string => typeof item === "string")
    : [];

  if (!isValidRole) {
    return {
      isValidRole: false,
      invalidRoleReason: invalidRoleReason || "No job titles found for input.",
      alternativeSuggestions,
      questions: [],
    };
  }

  const questions = parseInterviewQuestions(obj.questions);

  return {
    isValidRole: true,
    invalidRoleReason: "",
    alternativeSuggestions,
    questions,
  };
}

/**
 * Extracts a JSON object or array from a string that may contain markdown fences.
 * Handles cases where Gemini wraps JSON in ```json ... ``` blocks.
 */
export function extractJsonFromText(text: string): unknown {
  const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const raw = fenceMatch ? fenceMatch[1].trim() : text.trim();

  try {
    return JSON.parse(raw);
  } catch {
    // Attempt to extract a JSON object from anywhere in the text
    const objectMatch = raw.match(/\{[\s\S]*\}/);
    if (objectMatch) {
      return JSON.parse(objectMatch[0]);
    }
    // Attempt to extract a JSON array from anywhere in the text
    const arrayMatch = raw.match(/\[[\s\S]*\]/);
    if (arrayMatch) {
      return JSON.parse(arrayMatch[0]);
    }
    throw new Error("Could not parse JSON from AI response.");
  }
}

