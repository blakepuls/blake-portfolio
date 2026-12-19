"use client";

import { useEffect, useState } from "react";
import { LuMoon, LuSun } from "react-icons/lu";

type Theme = "light" | "dark";

/** Sets data-theme before first paint, so a light page never flashes dark. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t}catch(e){}`;

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  function toggle() {
    const next: Theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  }

  // Both icons render; CSS shows the right one, so the server markup matches.
  return (
    <button
      type="button"
      onClick={toggle}
      className="nav-icon -mr-2.5 text-[20px]"
      aria-label="Light mode"
      aria-pressed={theme === null ? undefined : theme === "light"}
      title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    >
      <LuSun aria-hidden="true" className="theme-icon-dark" />
      <LuMoon aria-hidden="true" className="theme-icon-light" />
    </button>
  );
}
