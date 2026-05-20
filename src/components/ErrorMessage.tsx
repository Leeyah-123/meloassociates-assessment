"use client";

interface ErrorMessageProps {
  message: string;
  alternativeSuggestions?: string[];
  onSuggestionClick?: (suggestion: string) => void;
  onDismiss: () => void;
}

/**
 * Accessible inline error alert. Role="alert" triggers aria-live announcement.
 * Displays error feedback with interactive suggestions when applicable.
 */
export function ErrorMessage({
  message,
  alternativeSuggestions,
  onSuggestionClick,
  onDismiss,
}: ErrorMessageProps) {
  return (
    <div
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      className={[
        "flex flex-col gap-3 p-4 rounded-xl",
        "bg-red-50 dark:bg-red-950/20",
        "border border-red-100 dark:border-red-900/40",
        "text-red-800 dark:text-red-300",
      ].join(" ")}
    >
      <div className="flex items-start gap-3 w-full">
        <AlertIcon className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold">{message}</p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss error"
          className={[
            "flex-shrink-0 p-1 rounded-lg",
            "text-red-500 dark:text-red-400",
            "hover:bg-red-100 dark:hover:bg-red-900/40",
            "focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1",
            "transition-colors duration-150",
          ].join(" ")}
        >
          <CloseIcon className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {alternativeSuggestions && alternativeSuggestions.length > 0 && (
        <div className="pl-7 mt-0.5 flex flex-col gap-2.5">
          <p className="text-xs text-red-700 dark:text-red-400 font-semibold tracking-wide">
            Did you mean or want to try one of these instead?
          </p>
          <div className="flex flex-wrap gap-2">
            {alternativeSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => onSuggestionClick?.(suggestion)}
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
    </div>
  );
}

function AlertIcon({ className }: { className?: string }) {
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
      <circle cx="12" cy="12" r="10" />
      <line x1="12" x2="12" y1="8" y2="12" />
      <line x1="12" x2="12.01" y1="16" y2="16" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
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
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
