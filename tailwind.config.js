/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gym: {
          black: '#080808',
          dark: '#111111',
          card: '#1a1a1a',
          border: '#252525',
          red: '#e63131',
          'red-dark': '#c42a2a',
          orange: '#f97316',
        },
      },
      fontFamily: {
        heading: ['Oswald', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

