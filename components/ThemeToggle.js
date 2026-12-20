"use client";

import { useEffect, useState } from "react";

/** Switches between light and dark theme and remembers the choice in localStorage. */
export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);

  // The initial theme was already applied to <html> by the layout script (avoids a flash)
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme);
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  }

  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      title={theme === "dark" ? "Light theme" : "Dark theme"}
    >
      {theme === null ? "" : theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
