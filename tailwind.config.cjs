/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          dark: '#0a0a0a',
          charcoal: '#171717',
          gold: '#d4af37',
          light: '#f5f5f5',
          muted: '#a3a3a3'
        }
      },
    },
  },
  plugins: [],
}