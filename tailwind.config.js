/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fef3f9',
          100: '#fde4f2',
          200: '#f9cee7',
          300: '#f4b8da',
          400: '#eea1cd',
          500: '#e68bbe',
          600: '#d4689e',
          700: '#b84d82',
          800: '#8f3961',
          900: '#6a2947',
          950: '#3d1229',
        },
        dark: {
          50: '#f6f7f9',
          100: '#eceef2',
          200: '#d5d9e3',
          300: '#b1baca',
          400: '#8795ab',
          500: '#677891',
          600: '#526178',
          700: '#434f62',
          800: '#3a4453',
          900: '#333b48',
          950: '#0e1117',
        },
        gold: {
          400: '#f5c842',
          500: '#e8b420',
          600: '#c99608',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
