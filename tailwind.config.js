/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#7C6FE0',
        'primary-light': '#EEEDFE',
        'primary-dark': '#534AB7',
        green: '#1bb87a',
        'green-light': '#edfaf3',
        amber: '#e6930a',
        'amber-light': '#fff3d4',
        orange: '#e85520',
        'orange-light': '#FAECE7',
        pink: '#d1456e',
        'pink-light': '#fbeaf0',
        background: '#f8f8fc',
        surface: '#ffffff',
      },
    },
  },
  plugins: [],
};
