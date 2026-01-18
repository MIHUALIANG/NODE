/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0F1115',
          secondary: '#161A22',
          tertiary: '#1C2230'
        },
        text: {
          primary: '#E6E8EE',
          secondary: '#A1A6B3'
        },
        accent: {
          DEFAULT: '#4C8DFF',
          hover: '#3A7BD9'
        }
      },
      borderRadius: {
        'lg': '12px'
      },
      boxShadow: {
        'card': '0 2px 8px rgba(0, 0, 0, 0.3)'
      }
    },
  },
  plugins: [],
}
