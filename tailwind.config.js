/** @type {import('tailwindcss').Config} */
const tokens = [
  "paper", "ink", "ink-2", "line", "mist", "leaf", "bus", "brick",
  "sky", "haze", "cloud", "mount", "far", "mid", "near", "deep",
  "stone", "shade", "pane", "road", "lake", "glint",
];

module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Values live in globals.css so the night toggle can swap them.
      colors: Object.fromEntries(tokens.map((name) => [name, `var(--${name})`])),
      fontFamily: { sans: ["var(--font-jakarta)", "system-ui", "sans-serif"] },
      maxWidth: { frame: "880px" },
    },
  },
  plugins: [],
};
