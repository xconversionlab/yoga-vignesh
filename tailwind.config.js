/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#F7F5EF',
          soft: '#FBFAF6',
          deep: '#EFECE2',
        },
        stone: {
          DEFAULT: '#E5E0D5',
          warm: '#D7D0C1',
        },
        forest: {
          DEFAULT: '#183C32',
          deep: '#0F2A22',
          soft: '#234E42',
          pale: '#2E5D4F',
        },
        sage: {
          light: '#C9D2C5',
          DEFAULT: '#9AAE9A',
          deep: '#455B4A',
        },
        charcoal: {
          DEFAULT: '#262625',
          soft: '#484843',
        },
        clay: {
          DEFAULT: '#A17755',
          deep: '#7D5A3D',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.2em',
        widest3: '0.28em',
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
