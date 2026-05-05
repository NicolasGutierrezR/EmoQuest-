/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('nativewind/preset')],
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary:      '#7C6FE0',
        primaryLight: '#EEEDFE',
        primaryDark:  '#534AB7',
        green:        '#1bb87a',
        amber:        '#e6930a',
        orange:       '#e85520',
        pink:         '#d1456e',
      },
    },
  },
  plugins: [],
};
