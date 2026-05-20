"use client";

interface JobTitleFormProps {
  jobTitle: string;
  isLoading: boolean;
  onJobTitleChange: (value: string) => void;
  onSubmit: () => void;
  onClear: () => void;
}

/**
 * Accessible job title input form with proper labels, keyboard support,
 * and ARIA attributes. Single responsibility: collect and submit job title.
 */
export function JobTitleForm({
  jobTitle,
  isLoading,
  onJobTitleChange,
  onSubmit,
  onClear,
}: JobTitleFormProps) {
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full"
      aria-label="Interview question generator"
      noValidate
    >
      <div className="flex flex-col gap-2">
        <label
          htmlFor="job-title-input"
          className="text-sm font-medium text-neutral-700 dark:text-neutral-300"
        >
          Job Title
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              id="job-title-input"
              type="text"
              value={jobTitle}
              onChange={(e) => onJobTitleChange(e.target.value)}
              placeholder="e.g. Customer Success Manager"
              disabled={isLoading}
              minLength={2}
              maxLength={200}
              autoComplete="off"
              spellCheck="true"
              aria-required="true"
              aria-describedby="job-title-hint"
              className={[
                "w-full px-4 py-3 rounded-xl border text-base",
                "bg-white dark:bg-neutral-900",
                "text-neutral-900 dark:text-neutral-100",
                "placeholder:text-neutral-400 dark:placeholder:text-neutral-500",
                "border-neutral-200 dark:border-neutral-700",
                "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                "transition-colors duration-150",
                "min-h-[48px]",
              ].join(" ")}
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={isLoading || jobTitle.trim().length < 2}
              aria-busy={isLoading}
              className={[
                "flex-1 sm:flex-none px-6 py-3 rounded-xl font-medium text-base",
                "bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800",
                "text-white",
                "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
                "dark:focus:ring-offset-neutral-950",
                "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-indigo-600 disabled:hover:text-white disabled:active:bg-indigo-600 disabled:active:scale-100",
                "transition-all duration-150",
                "min-h-[48px] whitespace-nowrap",
                "motion-safe:active:scale-95",
              ].join(" ")}
            >
              {isLoading ? "Generating…" : "Generate Questions"}
            </button>
            {jobTitle.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                disabled={isLoading}
                className={[
                  "px-5 py-3 rounded-xl font-medium text-base border",
                  "bg-white hover:bg-neutral-50 active:bg-neutral-100",
                  "dark:bg-neutral-900 dark:hover:bg-neutral-800 dark:active:bg-neutral-700",
                  "text-neutral-700 dark:text-neutral-300",
                  "border-neutral-200 dark:border-neutral-700",
                  "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
                  "dark:focus:ring-offset-neutral-950",
                  "disabled:opacity-40 disabled:cursor-not-allowed",
                  "transition-all duration-150",
                  "min-h-[48px] whitespace-nowrap",
                  "motion-safe:active:scale-95",
                ].join(" ")}
              >
                Clear
              </button>
            )}
          </div>
        </div>
        <p
          id="job-title-hint"
          className="text-xs text-neutral-500 dark:text-neutral-400"
        >
          Enter any role to generate tailored interview questions.
        </p>
      </div>
    </form>
  );
}

