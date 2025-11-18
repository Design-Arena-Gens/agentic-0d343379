/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        macos: {
          bg: '#1f1f1f',
          glass: 'rgba(255,255,255,0.08)'
        }
      },
      backdropBlur: {
        xs: '2px'
      },
      boxShadow: {
        dock: '0 10px 30px rgba(0,0,0,0.35)'
      }
    }
  },
  plugins: []
}
