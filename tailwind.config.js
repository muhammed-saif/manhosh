/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#080808',
        panel: '#111111',
        line: '#292929',
        muted: '#a5a5a5',
        bone: '#e8e4dc',
        copper: '#b88a61',
      },
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        sans: ['DM Sans', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 60px rgba(184, 138, 97, 0.13)',
      },
    },
  },
  plugins: [],
};
