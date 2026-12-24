/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#080d0a',        // intro / dark background
        bronze: {
          900: '#2c261d',
          700: '#3f372b',
          500: '#6b6050',
        },
        sand: {
          100: '#f6e6c8',
          300: '#ecc994',
          500: '#d99a58',
          700: '#b87335',
        },
        haze: '#b4b2ae',       // top of the sky
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
