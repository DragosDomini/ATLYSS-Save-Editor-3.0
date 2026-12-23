/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Quantico', 'system-ui', '-apple-system', 'sans-serif'],
        quantico: ['Quantico', 'sans-serif'],
        pacifico: ['Pacifico', 'cursive'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        parchment: {
          50: '#fdf9f3',
          100: '#f7eee2',
          200: '#eedec9',
          300: '#dfc8ae',
          400: '#c7ab8e',
          500: '#a3866c',
          600: '#7d624c',
          700: '#5a4433',
          800: '#3d2c20',
          900: '#271a12',
        },
        ember: {
          500: '#c8521e',
          600: '#b24315',
          700: '#92340f',
        },
      },
    },
  },
  plugins: [],
};
