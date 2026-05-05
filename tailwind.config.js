
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0A0F1E',
          50: '#f2f4f8',
          100: '#e6e9f0',
          200: '#c0c8d9',
          300: '#9aa6c2',
          400: '#506594',
          500: '#0A0F1E',
          600: '#090e1b',
          700: '#080b16',
          800: '#060912',
          900: '#05070f',
        },
        accent: {
          DEFAULT: '#E63946',
          hover: '#d62835',
          light: '#fceced',
        },
        surface: {
          light: '#FFFFFF',
          dark: '#121826',
        },
        border: {
          light: '#E5E7EB',
          dark: '#1F2937',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      animation: {
        'ticker': 'ticker 30s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
