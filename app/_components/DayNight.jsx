"use client";

const MOON = "M4 0h4v1h-2v1h-1v1h-1v4h1v1h1v1h2v1h-4v-1h-2v-1h-1v-1h-1v-4h1v-1h1v-1h2z";
const SUN = "M3 3h4v4h-4zM4 0h2v2h-2zM4 8h2v2h-2zM0 4h2v2h-2zM8 4h2v2h-2zM1 1h1v1h-1zM8 1h1v1h-1zM1 8h1v1h-1zM8 8h1v1h-1z";

/** Light and dark switch. layout.jsx sets the first value, globals.css does the coloring. */
export function DayNight() {
  const flip = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  };
  return (
    <button type="button" onClick={flip} aria-label="Switch between light and dark mode" className="day-night">
      <svg viewBox="0 0 10 10" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
        <path className="to-dark" d={MOON} />
        <path className="to-light" d={SUN} />
      </svg>
    </button>
  );
}
