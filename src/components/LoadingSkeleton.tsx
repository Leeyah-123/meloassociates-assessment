"use client";

/**
 * Animated skeleton loader displayed while questions are being generated.
 * Uses aria-live region on the parent; this component is purely visual.
 */
export function LoadingSkeleton() {
  return (
    <div
      className="flex flex-col gap-4"
      aria-hidden="true"
    >
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={[
            "rounded-2xl border border-neutral-100 dark:border-neutral-800",
            "bg-white dark:bg-neutral-900",
            "p-6",
            "shadow-sm dark:shadow-none",
          ].join(" ")}
        >
          {/* Category badge */}
          <div className="h-5 w-24 rounded-full shimmer-bg mb-4" />
          {/* Question text */}
          <div className="space-y-2 mb-4">
            <div className="h-4 rounded shimmer-bg w-full" />
            <div className="h-4 rounded shimmer-bg w-4/5" />
          </div>
          {/* Section labels + content */}
          <div className="space-y-3">
            <div className="h-3 rounded shimmer-bg w-20" />
            <div className="h-3 rounded shimmer-bg w-full" />
            <div className="h-3 rounded shimmer-bg w-3/4" />
          </div>
        </div>
      ))}
    </div>
  );
}
