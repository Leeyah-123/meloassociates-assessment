"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme, Theme } from "./ThemeProvider";

function SunIcon({ className }: { className?: string }) {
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
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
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
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

function MonitorIcon({ className }: { className?: string }) {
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
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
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
      <path d="m6 9 6 6 6-6" />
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
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

const options = [
  { value: "light", label: "Light", icon: SunIcon },
  { value: "dark", label: "Dark", icon: MoonIcon },
  { value: "system", label: "System", icon: MonitorIcon },
] as const;

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionsRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Active theme details
  const activeOption = options.find((opt) => opt.value === theme) || options[2];
  const ActiveIcon = activeOption.icon;

  // Handle click outside to close the dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Focus management when dropdown opens or changes focus index
  useEffect(() => {
    if (isOpen && focusedIndex >= 0 && focusedIndex < options.length) {
      optionsRefs.current[focusedIndex]?.focus();
    }
  }, [isOpen, focusedIndex]);

  const toggleMenu = () => {
    if (!isOpen) {
      setIsOpen(true);
      // Highlight the currently active theme when opening
      const activeIdx = options.findIndex((opt) => opt.value === theme);
      setFocusedIndex(activeIdx >= 0 ? activeIdx : 0);
    } else {
      setIsOpen(false);
    }
  };

  const selectTheme = (value: Theme) => {
    setTheme(value);
    setIsOpen(false);
    // Return focus to the trigger button (crucial for accessibility!)
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!isOpen) {
          toggleMenu();
        } else {
          setFocusedIndex((prev) => (prev + 1) % options.length);
        }
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!isOpen) {
          toggleMenu();
        } else {
          setFocusedIndex((prev) => (prev - 1 + options.length) % options.length);
        }
        break;
      case "Escape":
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        break;
      case "Tab":
        // Gracefully close on Tab navigation out
        setIsOpen(false);
        break;
      default:
        break;
    }
  };

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      {/* Dropdown Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        id="theme-switcher-button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls="theme-switcher-listbox"
        onClick={toggleMenu}
        onKeyDown={handleKeyDown}
        className={[
          "flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold cursor-pointer select-none",
          "bg-white dark:bg-neutral-900",
          "border-neutral-200 dark:border-neutral-800",
          "text-neutral-700 dark:text-neutral-300",
          "hover:bg-neutral-50 dark:hover:bg-neutral-800/80 hover:text-neutral-950 dark:hover:text-neutral-50",
          "focus:outline-none focus:ring-2 focus:ring-indigo-500",
          "transition-all duration-150 shadow-sm",
        ].join(" ")}
        title="Choose theme color"
        aria-label={`Theme: ${activeOption.label}. Select to change theme.`}
      >
        <ActiveIcon className="w-3.5 h-3.5 text-neutral-500 dark:text-neutral-400" />
        <span className="hidden sm:inline">{activeOption.label}</span>
        <ChevronDownIcon
          className={[
            "w-3.5 h-3.5 text-neutral-400 transition-transform duration-200",
            isOpen ? "rotate-180" : "",
          ].join(" ")}
        />
      </button>

      {/* Floating Dropdown Panel */}
      {isOpen && (
        <div
          id="theme-switcher-listbox"
          role="listbox"
          aria-label="Theme selector"
          aria-activedescendant={focusedIndex >= 0 ? `theme-option-${options[focusedIndex].value}` : undefined}
          className={[
            "absolute right-0 mt-2 w-32 rounded-xl overflow-hidden shadow-lg border z-50",
            "backdrop-blur-md bg-white/90 dark:bg-neutral-900/90",
            "border-neutral-200/50 dark:border-neutral-800/50",
            "animate-in fade-in slide-in-from-top-1 duration-150 ease-out origin-top-right",
          ].join(" ")}
        >
          <div className="p-1 flex flex-col gap-0.5">
            {options.map((opt, idx) => {
              const Icon = opt.icon;
              const isActive = theme === opt.value;
              const isFocused = idx === focusedIndex;

              return (
                <button
                  key={opt.value}
                  ref={(el) => {
                    optionsRefs.current[idx] = el;
                  }}
                  id={`theme-option-${opt.value}`}
                  role="option"
                  type="button"
                  aria-selected={isActive}
                  tabIndex={-1} // Let keyboard focus be managed programmatically
                  onClick={() => selectTheme(opt.value)}
                  onKeyDown={handleKeyDown}
                  onMouseEnter={() => setFocusedIndex(idx)}
                  className={[
                    "w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-xs font-semibold cursor-pointer select-none",
                    "text-left outline-none transition-colors duration-100",
                    isFocused
                      ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300"
                      : "text-neutral-700 dark:text-neutral-300",
                    isActive && !isFocused
                      ? "text-indigo-600 dark:text-indigo-400 font-bold"
                      : "",
                  ].join(" ")}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5 opacity-80" />
                    <span>{opt.label}</span>
                  </div>
                  {isActive && (
                    <CheckIcon className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
