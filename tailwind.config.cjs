/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        atlanta: {
          blue: '#004c97',
          teal: '#00a6b4',
          navy: '#0b1f3f',
          sky: '#edf7ff',
          gray: '#f3f5f7'
        }
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(11, 31, 63, 0.35)'
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
