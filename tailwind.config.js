/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["ui-sans-serif","system-ui","-apple-system","Segoe UI","Roboto","Inter","Helvetica Neue","Arial","Noto Sans","Apple Color Emoji","Segoe UI Emoji"],
      },
    },
  },
  darkMode: "class",
  plugins: [],
};
