/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dairy: {
          50: '#f0f8ff',
          100: '#e0f0ff',
          200: '#bae0ff',
          300: '#7cc8ff',
          400: '#36abff',
          500: '#0a8df5',
          600: '#0070e0',
          700: '#015ab9',
          800: '#064c96',
          900: '#0b3f7a',
          950: '#0d2c52',
        },
        pasture: {
          50: '#f2fbf4',
          100: '#e2f6e5',
          200: '#c6ebcd',
          300: '#9ad9a8',
          400: '#66c07e',
          500: '#3fa45f',
          600: '#2c8449',
          700: '#25683c',
          800: '#205333',
          900: '#1b442c',
          950: '#0d2518',
        },
        cream: {
          50: '#fdfaf3',
          100: '#faf3e3',
          200: '#f3e4c4',
          300: '#eacf9a',
          400: '#dfb26d',
        },
        beige: {
          50: '#faf8f4',
          100: '#f3efe6',
          200: '#e6ddcb',
          300: '#d4c3a3',
        },
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      keyframes: {
        'milk-float': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(3deg)' },
        },
        'wave-slow': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.7' },
        },
      },
      animation: {
        'milk-float': 'milk-float 7s ease-in-out infinite',
        'wave-slow': 'wave-slow 14s linear infinite',
        'fade-in-up': 'fade-in-up 0.9s ease-out both',
        'pulse-soft': 'pulse-soft 5s ease-in-out infinite',
      },
      boxShadow: {
        card: '0 18px 50px -18px rgba(13, 44, 82, 0.22)',
        'card-hover': '0 30px 70px -22px rgba(13, 44, 82, 0.38)',
      },
    },
  },
  plugins: [],
};
