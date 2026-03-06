/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#050D15",
          900: "#0A1520",
          800: "#0D1B2A",
          700: "#112236",
          600: "#1A3A5C",
        },
        brand: {
          red: "#E63329",
          green: "#4ADE80",
          cyan: "#06B6D4",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
