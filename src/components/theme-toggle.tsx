"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useRef } from "react";

type Theme = "dark" | "light";

type Labels = { toLight: string; toDark: string };

function applyTheme(theme: Theme, button: HTMLButtonElement, labels: Labels) {
  const root = document.documentElement;
  root.classList.remove("dark", "light");
  root.classList.add(theme);
  button.setAttribute("aria-pressed", String(theme === "light"));
  button.setAttribute(
    "aria-label",
    theme === "dark" ? labels.toLight : labels.toDark,
  );

  const color = theme === "light" ? "#f6f5f2" : "#080808";
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute("content", color));
}

export function ThemeToggle({ toLight, toDark }: Labels) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) {
      return;
    }

    const currentTheme: Theme = document.documentElement.classList.contains(
      "light",
    )
      ? "light"
      : "dark";
    applyTheme(currentTheme, button, { toLight, toDark });
  }, [toLight, toDark]);

  function handleThemeChange() {
    const button = buttonRef.current;
    if (!button) {
      return;
    }

    const root = document.documentElement;
    const nextTheme: Theme = root.classList.contains("dark") ? "light" : "dark";
    root.classList.add("theme-shifting");

    try {
      localStorage.setItem("theme", nextTheme);
    } catch {}

    applyTheme(nextTheme, button, { toLight, toDark });
    window.setTimeout(() => root.classList.remove("theme-shifting"), 240);
  }

  return (
    <button
      ref={buttonRef}
      id="theme-toggle"
      type="button"
      className="relative flex size-11 cursor-pointer items-center justify-center border border-border bg-transparent text-foreground transition-colors duration-150 hover:border-muted-foreground hover:bg-surface-raised"
      aria-label={toLight}
      aria-pressed="false"
      onClick={handleThemeChange}
    >
      <Sun aria-hidden="true" className="hidden size-4 dark:block" />
      <Moon aria-hidden="true" className="size-4 dark:hidden" />
    </button>
  );
}
