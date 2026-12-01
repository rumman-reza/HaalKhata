/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: { DEFAULT: '#FBF0DC', dark: '#F3E3C3', light: '#FFF8EC' },
        sage: { DEFAULT: '#ABAA7A', dark: '#8C8B5C', light: '#D9D8BC' },
        mustard: { DEFAULT: '#F0C46A', dark: '#D9A441', light: '#FBE7BC' },
        ink: { DEFAULT: '#4E4744', soft: '#7A716C' },
        alert: { DEFAULT: '#D64545', light: '#FBE1DE' },
        ok: { DEFAULT: '#4E9A5E', light: '#E0F0E3' },
        warn: { DEFAULT: '#F08A24', light: '#FDE8D2' },
      },
      fontFamily: {
        sans: ['"Noto Sans Bengali"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 8px rgba(78, 71, 68, 0.08)',
      },
    },
  },
  plugins: [],
}
