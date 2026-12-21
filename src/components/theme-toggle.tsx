"use client";

import { Moon, Sun } from "lucide-react";
import { toggleTheme, useIsDark } from "@/lib/theme";

/** An upright switch: the gold knob rests on the sun in the light theme and on the moon in the dark one. */
export function ThemeToggle() {
  const isDark = useIsDark();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark theme"
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={toggleTheme}
      className="fixed bottom-4 right-4 z-30 flex cursor-pointer flex-col rounded-full border border-base-300 bg-base-100 p-1 shadow-md transition-colors duration-300 hover:border-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary print:hidden"
    >
      <span className="absolute left-1 top-1 size-8 rounded-full bg-secondary transition-transform duration-300 ease-out motion-reduce:transition-none dark:translate-y-8" aria-hidden />
      <span className="relative flex size-8 items-center justify-center text-secondary-content dark:text-base-content/70" aria-hidden>
        <Sun className="size-4" />
      </span>
      <span className="relative flex size-8 items-center justify-center text-base-content/70 dark:text-secondary-content" aria-hidden>
        <Moon className="size-4" />
      </span>
    </button>
  );
}
