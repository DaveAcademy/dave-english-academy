/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#101828',
        paper: '#F5F7FC',
        brand: {
          50: '#EEF2FF',
          100: '#DDE4FF',
          400: '#7C93F9',
          500: '#4F6EF7',
          600: '#202D50',
          700: '#101828',
        },
        accent: '#A5B4FC',
        gold: '#D4B77A',
        active: '#1F9D7C',
        inactive: '#E1584B',
        levelA: '#4F6EF7',
        levelB: '#D4B77A',
        levelC: '#8B7CF6',
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(27, 36, 48, 0.06), 0 1px 3px rgba(27, 36, 48, 0.08)',
      },
    },
  },
  plugins: [],
};
