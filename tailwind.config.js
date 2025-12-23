/** @type {import('tailwindcss').Config} */
export default {
  // 1. Dark mode'u 'class' stratejisi ile etkinleştiriyoruz.
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}