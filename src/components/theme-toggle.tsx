"use client";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const current = root.dataset.theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be unavailable in private windows; the theme still changes for this visit.
    }
  }

  return (
    <button type="button" onClick={toggle} className="min-h-11 cursor-pointer px-2 text-sm text-muted hover:text-ink" aria-label="Switch colour theme">
      Theme
    </button>
  );
}
