"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

export const ThemeToggle = () => {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="size-9 border-2 border-steel bg-gunmetal hover:border-acid hover:text-acid transition-colors flex items-center justify-center"
    >
      {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
};
