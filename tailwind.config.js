/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          light: '#FBF9F4',
          DEFAULT: '#F5F2EA',
          dark: '#EDE7D9',
          muted: '#E6DFC target',
        },
        charcoal: {
          light: '#333333',
          DEFAULT: '#171717',
          dark: '#0A0A0A',
        },
        burgundy: {
          light: '#991B1B',
          DEFAULT: '#7F1D1D',
          dark: '#5B1313',
          subtle: '#FAF5F5',
        },
        ochre: {
          light: '#B88E63',
          DEFAULT: '#A67C52',
          dark: '#8C633C',
          subtle: '#F7F3EE',
        },
        academic: {
          gray: '#6B6B6B',
          lightgray: '#9CA3AF',
          border: '#E2DBCF',
          card: '#FBF9F4',
        }
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', '"Inter"', 'sans-serif'],
        serif: ['"Playfair Display"', '"Noto Serif"', 'serif'],
      },
      boxShadow: {
        'academic': '0 4px 20px -2px rgba(23, 23, 23, 0.05), 0 2px 6px -1px rgba(23, 23, 23, 0.03)',
        'academic-hover': '0 10px 30px -4px rgba(23, 23, 23, 0.08), 0 4px 12px -2px rgba(23, 23, 23, 0.04)',
      }
    },
  },
  plugins: [],
}
