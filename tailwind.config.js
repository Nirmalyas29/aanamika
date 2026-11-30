/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: { 50: '#FBF6EC', 100: '#F5ECDA', 200: '#EADCBE', 300: '#DCC9A0' },
        wine: { 600: '#8E1B28', 700: '#7A1520', 800: '#5E0F18', 900: '#3F0A10' },
        gold: { 300: '#D4B36A', 500: '#A87A1E', 600: '#8C6416' },
        clay: { 400: '#C9775A', 500: '#B4593B', 600: '#9A4A2F' },
        ink: '#2A1812',
        wa: '#1E7F4F',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Hind Siliguri"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        weave: { from: { clipPath: 'inset(0 100% 0 0)' }, to: { clipPath: 'inset(0 0 0 0)' } },
      },
      animation: { weave: 'weave 1.6s cubic-bezier(.6,.05,.2,1) .2s both' },
    },
  },
  plugins: [],
};
