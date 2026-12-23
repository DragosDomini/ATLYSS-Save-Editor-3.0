/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        atlyss: {
          dark: '#0f172a',
          card: '#1e293b',
          border: '#334155',
          accent: '#8b5cf6',
          accentHover: '#7c3aed',
        }
      }
    },
  },
  plugins: [],
}
