/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0A192F',
        },
        dark: {
          800: '#111827',
          900: '#0B1120',
        },
      },
      backgroundImage: {
        // 'grid-pattern': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M54 48L6 48M54 12L6 12M30 54L30 6' stroke='rgba(255,255,255,0.05)' stroke-linecap='square'/%3E%3C/svg%3E\")",
        'grids': "url('/grids.png')"
      },
    },
  },
  plugins: [],
};