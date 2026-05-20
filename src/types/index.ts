/**
 * Represents a single AI-generated interview question with full context.
 */
export interface InterviewQuestion {
  category: string;
  question: string;
  rationale: string;
  evaluationCriteria: string;
}

/**
 * The shape of a successful API response from /api/generate-questions.
 */
export interface GenerateQuestionsResponse {
  questions: InterviewQuestion[];
}

/**
 * The shape of an error response from /api/generate-questions.
 */
export interface ApiErrorResponse {
  error: string;
  alternativeSuggestions?: string[];
}

/**
 * Union type for the API response (success or error).
 */
export type ApiResponse = GenerateQuestionsResponse | ApiErrorResponse;

/**
 * Discriminated union for the async state of the question generator.
 */
export type GeneratorState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; questions: InterviewQuestion[]; jobTitle: string }
  | { status: "error"; message: string; alternativeSuggestions?: string[] };
