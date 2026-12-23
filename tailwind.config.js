/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        ink: "#141414",
        "ink-2": "#666666",
        line: "#E4E4E4",
        orange: "#FFCDB2",
        blue: "#C3DBFF",
        yellow: "#FFE39A",
        pink: "#F8D0DE",
      },
      fontFamily: { sans: ["var(--font-jakarta)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
