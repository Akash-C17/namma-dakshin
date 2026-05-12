/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        banana: {
          50: '#f2f9f4',
          100: '#dff2e4',
          600: '#166534',
          700: '#14532d',
          800: '#0f3f22',
          900: '#0a2b17',
        },
        turmeric: {
          50: '#fffbeb',
          100: '#fef3c7',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
        ivory: '#fdfaf5',
        espresso: '#291d14',
      },
    },
  },
  plugins: [],
};
