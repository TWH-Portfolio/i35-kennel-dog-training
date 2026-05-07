/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: 'hsl(42 25% 96%)',
        'cream-dark': 'hsl(42 18% 90%)',
        forest: {
          DEFAULT: 'hsl(150 28% 22%)',
          light: 'hsl(150 20% 32%)',
          dark: 'hsl(150 28% 12%)',
        },
        bark: 'hsl(30 20% 30%)',
        sand: 'hsl(42 30% 85%)',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
