"use client";

import { useState, useCallback } from "react";
import type { GeneratorState, GenerateQuestionsResponse, ApiErrorResponse } from "@/types";

interface UseQuestionGeneratorReturn {
  state: GeneratorState;
  jobTitle: string;
  setJobTitle: (value: string) => void;
  generate: (overrideTitle?: string) => Promise<void>;
  reset: () => void;
  clear: () => void;
}

/**
 * Custom hook encapsulating all question generation logic and state.
 * Keeps components focused on presentation only.
 */
export function useQuestionGenerator(): UseQuestionGeneratorReturn {
  const [jobTitle, setJobTitle] = useState("");
  const [state, setState] = useState<GeneratorState>({ status: "idle" });

  const generate = useCallback(async (overrideTitle?: string) => {
    const activeTitle = typeof overrideTitle === "string" ? overrideTitle : jobTitle;
    const trimmed = activeTitle.trim();
    if (!trimmed) {
      setState({ status: "error", message: "Please enter a job title." });
      return;
    }

    if (trimmed.length < 2) {
      setState({
        status: "error",
        message: "Job title must be at least 2 characters long.",
      });
      return;
    }

    setState({ status: "loading" });

    try {
      const response = await fetch("/api/generate-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobTitle: trimmed }),
      });

      const data: GenerateQuestionsResponse | ApiErrorResponse = await response.json();

      if (!response.ok || "error" in data) {
        const errorMessage =
          "error" in data ? data.error : "Something went wrong. Please try again.";
        const alternativeSuggestions =
          "error" in data ? data.alternativeSuggestions : undefined;
        setState({
          status: "error",
          message: errorMessage,
          alternativeSuggestions,
        });
        return;
      }

      setState({ status: "success", questions: data.questions, jobTitle: trimmed });
    } catch {
      setState({
        status: "error",
        message: "Unable to connect. Please check your connection and try again.",
      });
    }
  }, [jobTitle]);

  const reset = useCallback(() => {
    setState({ status: "idle" });
  }, []);

  const clear = useCallback(() => {
    setJobTitle("");
    setState({ status: "idle" });
  }, []);

  return { state, jobTitle, setJobTitle, generate, reset, clear };
}

