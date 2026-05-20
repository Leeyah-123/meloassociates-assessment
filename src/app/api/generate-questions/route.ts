import { NextRequest, NextResponse } from "next/server";
import { generateInterviewQuestions } from "@/services/gemini";
import type { GenerateQuestionsResponse, ApiErrorResponse } from "@/types";

/**
 * POST /api/generate-questions
 * Accepts { jobTitle: string } and returns structured interview questions.
 */
export async function POST(
  request: NextRequest
): Promise<NextResponse<GenerateQuestionsResponse | ApiErrorResponse>> {
  let jobTitle: string;

  try {
    const body = await request.json();
    jobTitle = body?.jobTitle;
  } catch {
    return NextResponse.json(
      { error: "Invalid request format." },
      { status: 400 }
    );
  }

  if (!jobTitle || typeof jobTitle !== "string" || jobTitle.trim().length === 0) {
    return NextResponse.json(
      { error: "A job title is required." },
      { status: 400 }
    );
  }

  const trimmedTitle = jobTitle.trim();
  if (trimmedTitle.length < 2) {
    return NextResponse.json(
      { error: "Job title must be at least 2 characters long." },
      { status: 400 }
    );
  }

  const sanitizedTitle = trimmedTitle.slice(0, 200);

  try {
    const result = await generateInterviewQuestions(sanitizedTitle);
    
    if (!result.isValidRole) {
      return NextResponse.json(
        { 
          error: result.invalidRoleReason,
          alternativeSuggestions: result.alternativeSuggestions 
        },
        { status: 400 }
      );
    }

    return NextResponse.json({ questions: result.questions });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "An unexpected error occurred. Please try again.";

    console.error("[generate-questions] error:", error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
