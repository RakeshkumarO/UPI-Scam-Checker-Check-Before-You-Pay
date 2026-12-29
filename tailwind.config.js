/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f6f5ed",
        ink: "#19281f",
        leaf: "#196b49",
        muted: "#68746a",
      },
      fontFamily: {
        display: ["Georgia", "serif"],
        sans: ["Trebuchet MS", "Arial", "sans-serif"],
        mono: ["Consolas", "monospace"],
      },
      boxShadow: {
        card: "0 15px 40px rgb(25 40 31 / 8%), 0 2px 7px rgb(25 40 31 / 4%)",
      },
    },
  },
  plugins: [],
};
