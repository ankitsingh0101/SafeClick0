/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B2545',
          50: '#eef2f8',
          100: '#d4dde9',
          200: '#a9bbd2',
          300: '#7e99bc',
          400: '#5377a6',
          500: '#3a5d8b',
          600: '#2d4a72',
          700: '#1f3a5e',
          800: '#0B2545',
          900: '#081d36',
        },
        brand: {
          DEFAULT: '#1E88E5',
          50: '#e3f2fd',
          100: '#bbdefb',
          200: '#90caf9',
          300: '#64b5f6',
          400: '#42a5f5',
          500: '#1E88E5',
          600: '#1976d2',
          700: '#1565c0',
          800: '#0d47a1',
          900: '#082c6e',
        },
      },
    },
  },
  plugins: [],
};
