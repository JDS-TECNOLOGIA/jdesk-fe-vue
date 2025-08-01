/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        primary: '#D946EF',
        secondary: '#6366F1',
        accent: '#EC4899',
        gradientFrom: '#D946EF',
        gradientTo: '#8B5CF6',
      },
    },
  },
  plugins: [],
}

