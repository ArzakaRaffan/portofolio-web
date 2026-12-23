"use client";

// layout.jsx sets the first value, globals.css does the coloring.
export const flipTheme = () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  const apply = () => { document.documentElement.dataset.theme = next; };
  localStorage.setItem("theme", next);
  // Browsers with view transitions fade between the two, the others switch at once
  if (document.startViewTransition) document.startViewTransition(apply); else apply();
};

export function DayNight() {
  return (
    <button type="button" onClick={flipTheme} aria-label="Switch between light and dark mode" className="-m-2 block p-2">
      <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]" aria-hidden="true">
        <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor" />
      </svg>
    </button>
  );
}
