
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brown: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          200: '#eaddd7',
          300: '#d0b9af',
          400: '#b38f7d',
          500: '#966d58',
          600: '#795548',
          700: '#5d4037',
          800: '#4e342e',
          900: '#3e2723',
        },
        beige: {
          50: '#fcfaf2',
          100: '#f7f3e4',
          200: '#f0e9cd',
          300: '#e8dbb0',
          400: '#dfca93',
          500: '#d6b876',
          600: '#c29d5a',
          700: '#a3814b',
          800: '#84663e',
          900: '#664c31',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
