/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#064e3b',
          DEFAULT: '#064e3b', // Forest Green
        },
        sage: {
          DEFAULT: '#8A9A86', // Sage Green
          light: '#B2BDB0',
          dark: '#5D6B5A',
        },
        beige: {
          DEFAULT: '#F5F5DC', // Beige
          light: '#FDFDF4',
        },
        offwhite: '#FAF9F6', // Off White
        olive: {
          DEFAULT: '#808000', // Olive
          light: '#A0A040',
        },
        gold: {
          DEFAULT: '#D4AF37', // Soft Gold
          light: '#E6C96C',
        }
      },
      fontFamily: {
        heading: ['Poppins', 'Clash Display', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(0,0,0,0.08)',
        'float': '0 20px 40px -10px rgba(0,0,0,0.1)',
      }
    },
  },
  plugins: [],
}
