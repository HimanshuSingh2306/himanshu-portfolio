"use client";

import { Moon, Sun } from "lucide-react";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage may be blocked. The current page still supports both themes.
  }
}

export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-panel transition-colors hover:border-accent"
    >
      <span className="[[data-theme=light]_&]:hidden">
        <Sun size={20} aria-hidden />
        <span className="sr-only">Switch to light theme</span>
      </span>
      <span className="hidden [[data-theme=light]_&]:block">
        <Moon size={20} aria-hidden />
        <span className="sr-only">Switch to dark theme</span>
      </span>
    </button>
  );
}
