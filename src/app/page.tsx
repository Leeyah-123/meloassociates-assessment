"use client";

import { useQuestionGenerator } from "@/hooks/useQuestionGenerator";
import { JobTitleForm } from "@/components/JobTitleForm";
import { QuestionList } from "@/components/QuestionList";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { ErrorMessage } from "@/components/ErrorMessage";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

/**
 * Main interview question generator page.
 * Orchestrates state from the hook and delegates rendering to focused components.
 */
export default function Home() {
  const { state, jobTitle, setJobTitle, generate, reset, clear } =
    useQuestionGenerator();

  const isLoading = state.status === "loading";

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      {/* Skip to main content link for keyboard users */}
      <a
        href="#main-content"
        className={[
          "sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4",
          "focus:z-50 focus:px-4 focus:py-2 focus:bg-white dark:focus:bg-neutral-900",
          "focus:rounded-lg focus:shadow-lg focus:text-indigo-600",
          "focus:outline-none focus:ring-2 focus:ring-indigo-500",
          "text-sm font-medium",
        ].join(" ")}
      >
        Skip to main content
      </a>

      {/* Page header */}
      <header className="border-b border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center flex-shrink-0"
              aria-hidden="true"
            >
              <BriefcaseIcon className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                InterviewIQ
              </span>
              <span className="hidden sm:inline text-sm text-neutral-400 dark:text-neutral-500 ml-2">
                AI-powered interview question generator
              </span>
            </div>
          </div>
          <ThemeSwitcher />
        </div>
      </header>

      {/* Main content */}
      <main id="main-content" className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        {/* Page heading */}
        <div className="mb-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight mb-3">
            Generate Interview Questions
          </h1>
          <p className="text-base text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-xl">
            Enter a job title and get three thoughtful, role-specific interview
            questions — complete with evaluation criteria.
          </p>
        </div>

        {/* Input form */}
        <div className="mb-8">
          <JobTitleForm
            jobTitle={jobTitle}
            isLoading={isLoading}
            onJobTitleChange={setJobTitle}
            onSubmit={generate}
            onClear={clear}
          />
        </div>

        {/* Async output region — aria-live for screen reader announcements */}
        <div
          aria-live="polite"
          aria-atomic="false"
          aria-relevant="additions removals"
        >
          {/* Screen-reader-only status */}
          <span className="sr-only">
            {state.status === "loading" && "Generating interview questions, please wait."}
            {state.status === "success" &&
              `${state.questions.length} interview questions generated for ${state.jobTitle}.`}
            {state.status === "error" && `Error: ${state.message}`}
          </span>

          {/* Idle/Empty state */}
          {state.status === "idle" && (
            <div className="rounded-2xl border border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-8 text-center shadow-sm dark:shadow-none">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-4" aria-hidden="true">
                <SparklesIcon className="w-6 h-6" />
              </div>
              <h2 className="text-base font-semibold text-neutral-950 dark:text-neutral-50 mb-2">
                Ready to generate interview questions?
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-sm mx-auto mb-6">
                Type in a role above or select one of these popular examples to get started instantly.
              </p>
              <div className="flex flex-wrap gap-2 justify-center max-w-md mx-auto">
                {["Customer Success Manager", "Founding Engineer", "Product Manager", "Data Scientist"].map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={async () => {
                      setJobTitle(suggestion);
                      await generate(suggestion);
                    }}
                    className={[
                      "px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide border",
                      "bg-white hover:bg-neutral-50 active:bg-neutral-100",
                      "dark:bg-neutral-900 dark:hover:bg-neutral-800 dark:active:bg-neutral-700",
                      "text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300",
                      "border-neutral-200 dark:border-neutral-800 hover:border-indigo-200 dark:hover:border-indigo-900",
                      "transition-all duration-150 shadow-sm cursor-pointer",
                      "focus:outline-none focus:ring-2 focus:ring-indigo-500",
                      "motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98]",
                    ].join(" ")}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Loading state */}
          {state.status === "loading" && <LoadingSkeleton />}

          {/* Error state */}
          {state.status === "error" && (
            <ErrorMessage
              message={state.message}
              alternativeSuggestions={state.alternativeSuggestions}
              onSuggestionClick={async (suggestion) => {
                setJobTitle(suggestion);
                await generate(suggestion);
              }}
              onDismiss={reset}
            />
          )}

          {/* Success state */}
          {state.status === "success" && (
            <QuestionList
              questions={state.questions}
              jobTitle={state.jobTitle}
              onRegenerate={generate}
              isLoading={isLoading}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-100 dark:border-neutral-800 mt-auto">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5">
          <p className="text-xs text-neutral-400 dark:text-neutral-500 text-center">
            AI-generated questions may require review. Always adapt to your specific hiring context.
          </p>
        </div>
      </footer>
    </div>
  );
}

function BriefcaseIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function SparklesIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z" />
      <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5Z" />
      <path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z" />
    </svg>
  );
}
