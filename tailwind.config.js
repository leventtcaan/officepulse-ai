/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pulse: {
          ink: "#17211d",
          green: "#26735f",
          mint: "#e7f4ee",
          line: "#d9e4de"
        }
      }
    }
  },
  plugins: [],
};
