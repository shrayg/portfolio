/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'chungus': ['chungusfont', 'Trebuchet MS', 'Arial', 'sans-serif'],
      },
      colors: {
        'custom-gray': '#939393',
        'custom-white': '#FFF6F6',
        'bright-green': '#00FF41',
      },
    },
  },
  plugins: [],
}

