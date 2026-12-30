/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#101828',
        paper: '#F5F7FC',
        // Midnight Indigo brand palette (approved public identity). 500 is the
        // primary action color; 600/700 are the deep navy tones used by the
        // public site and app chrome. Accent/gold support the public brand.
        brand: {
          50: '#EEF2FF',
          100: '#DDE4FF',
          400: '#7C93F9',
          500: '#4F6EF7',
          600: '#3D5CE6',
          700: '#2948D2',
        },
        accent: '#A5B4FC',
        gold: '#D4B77A',
        active: '#1F9D7C',
        inactive: '#E1584B',
        levelA: '#4F6EF7',
        levelA1: '#2C9E8F',
        levelD: '#2C9E8F',
        levelB: '#D4B77A',
        levelC: '#8B7CF6',
      },
      fontFamily: {
        // Single primary family (Plus Jakarta Sans) for display + body.
        // Hierarchy is carried by weight/size (font-display classes keep
        // their meaning); verified to include Uzbek OÊ»/GÊ» (U+02BB).
        display: ['\"Plus Jakarta Sans\"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        body: ['\"Plus Jakarta Sans\"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(27, 36, 48, 0.06), 0 1px 3px rgba(27, 36, 48, 0.08)',
      },
    },
  },
  plugins: [],
};
