"use client";

import { useState, useCallback } from "react";
import type { InterviewQuestion } from "@/types";

/** Maps question categories to a subtle accent color. */
const CATEGORY_COLORS: Record<string, string> = {
  Behavioral:
    "bg-violet-50 text-violet-700 border-violet-100 dark:bg-violet-950/40 dark:text-violet-300 dark:border-violet-900/50",
  Situational:
    "bg-sky-50 text-sky-700 border-sky-100 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-900/50",
  Competency:
    "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900/50",
  Technical:
    "bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900/50",
  Leadership:
    "bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-900/50",
};

const DEFAULT_CATEGORY_COLOR =
  "bg-neutral-50 text-neutral-600 border-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-700";

interface QuestionCardProps {
  question: InterviewQuestion;
  index: number;
}

/**
 * Renders a single interview question with its metadata and a copy button.
 * Single responsibility: display one question in a readable, copyable format.
 */
export function QuestionCard({ question, index }: QuestionCardProps) {
  const [copied, setCopied] = useState(false);

  const categoryColor =
    CATEGORY_COLORS[question.category] ?? DEFAULT_CATEGORY_COLOR;

  const copyText = `Question: ${question.question}\n\nRationale: ${question.rationale}\n\nWhat to evaluate: ${question.evaluationCriteria}`;

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — fail silently (user can select text manually)
    }
  }, [copyText]);

  return (
    <article
      className={[
        "group relative rounded-2xl border",
        "border-neutral-100 dark:border-neutral-800",
        "bg-white dark:bg-neutral-900",
        "p-6 motion-safe:transition-shadow duration-200",
        "hover:shadow-sm dark:hover:shadow-none",
      ].join(" ")}
      aria-labelledby={`question-${index}-heading`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold text-neutral-400 dark:text-neutral-500 tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className={[
              "inline-flex items-center px-2.5 py-0.5 rounded-full",
              "text-xs font-medium border",
              categoryColor,
            ].join(" ")}
          >
            {question.category}
          </span>
        </div>

        {/* Copy button */}
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Copied to clipboard" : `Copy question ${index + 1} to clipboard`}
          aria-pressed={copied}
          className={[
            "flex-shrink-0 inline-flex items-center gap-1.5",
            "px-2.5 py-1.5 rounded-lg text-xs font-medium",
            "border transition-all duration-150",
            "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1",
            "dark:focus:ring-offset-neutral-900",
            copied
              ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800"
              : "bg-neutral-50 text-neutral-500 border-neutral-200 hover:bg-neutral-100 dark:bg-neutral-800 dark:text-neutral-400 dark:border-neutral-700 dark:hover:bg-neutral-700",
          ].join(" ")}
        >
          {copied ? (
            <>
              <CheckIcon className="w-3.5 h-3.5" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <CopyIcon className="w-3.5 h-3.5" aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>

      {/* Question text */}
      <h3
        id={`question-${index}-heading`}
        className="text-base font-semibold text-neutral-900 dark:text-neutral-100 leading-snug mb-4"
      >
        {question.question}
      </h3>

      {/* Metadata sections */}
      <div className="space-y-3 border-t border-neutral-50 dark:border-neutral-800 pt-4">
        <MetadataSection label="Why ask this" content={question.rationale} />
        <MetadataSection
          label="What to evaluate"
          content={question.evaluationCriteria}
        />
      </div>
    </article>
  );
}

function MetadataSection({
  label,
  content,
}: {
  label: string;
  content: string;
}) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-1">
        {label}
      </dt>
      <dd className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
        {content}
      </dd>
    </div>
  );
}

function CopyIcon({ className }: { className?: string }) {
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
      aria-hidden="true"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
