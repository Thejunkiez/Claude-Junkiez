/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#16a34a',
          'green-light': '#22c55e',
          'green-dark': '#15803d',
          orange: '#f97316',
          'orange-light': '#fb923c',
        },
        surface: {
          900: '#060b14',
          800: '#0d1526',
          700: '#111f35',
          600: '#162540',
          500: '#1a2d4a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-green': '0 0 20px rgba(34,197,94,0.15)',
        'glow-orange': '0 0 20px rgba(249,115,22,0.15)',
      }
    },
  },
  plugins: [],
}
