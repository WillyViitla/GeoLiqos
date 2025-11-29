/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // we’ll attach “dark” to <html>
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // one-stop “brand” colour
        brand: {
          50: '#f0f4ff', 900: '#0f172a',
          DEFAULT: '#1e293b',
        },
      },
    },
  },
  plugins: [],
};