/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'lorente-beige': '#D4B997', // That specific luxury beige from your image
        'lorente-black': '#1a1a1a', // A softer, premium black
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'], // Elegant headings
        sans: ['"Inter"', 'sans-serif'],        // Clean body text
      }
    },
  },
  plugins: [],
}