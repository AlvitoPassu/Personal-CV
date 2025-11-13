/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Poppins", "ui-sans-serif", "system-ui"],
        body: ["Inter", "ui-sans-serif", "system-ui"]
      },
      colors: {
        brand: {
          DEFAULT: "#5B21B6",
          light: "#7C3AED",
          dark: "#4C1D95"
        }
      }
    }
  },
  plugins: []
}

