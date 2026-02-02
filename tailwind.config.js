/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#E60000",
        primaryShade: "#ff3333",
        secondary: "#FFD400",
        danger: "#e3342f",
      },
    },
  },
  plugins: [],
};
