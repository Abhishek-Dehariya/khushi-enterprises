"use client";

import { useEffect, useSyncExternalStore } from "react";

type Theme = "day" | "night";
const storageKey = "ke-theme";

function subscribe(onChange: () => void) {
  window.addEventListener("ke-theme-change", onChange);
  return () => window.removeEventListener("ke-theme-change", onChange);
}

function getTheme(): Theme {
  return window.localStorage.getItem(storageKey) === "day" ? "day" : "night";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "night");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const nextTheme = theme === "night" ? "day" : "night";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem(storageKey, nextTheme);
    window.dispatchEvent(new Event("ke-theme-change"));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "night" ? "day" : "night"} view`}
      title={`Switch to ${theme === "night" ? "day" : "night"} view`}
      className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 text-white shadow-sm backdrop-blur-md transition-colors hover:border-solar-400/60 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-400"
    >
      {theme === "night" ? (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4">
          <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M2.5 12h2m15 0h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4">
          <path d="M20.3 15.4A8.4 8.4 0 0 1 8.6 3.7 8.5 8.5 0 1 0 20.3 15.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      )}
      <span className="hidden text-xs font-semibold sm:inline">
        {theme === "night" ? "Day view" : "Night view"}
      </span>
    </button>
  );
}
