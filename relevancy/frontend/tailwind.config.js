/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Merriweather', 'serif'], // Add serif for book feel
      },
      colors: {
        // "Dark Book" Theme Palette
        paper: {
          50: '#fafaf9',
          100: '#f5f5f4', // warm-gray-100 (Text Light)
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e', // Muted Text
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#292524', // Card Backgrounds
          900: '#1c1917', // Main Background (Dark Leather/Charcoal)
          950: '#0c0a09',
        },
        accent: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b', // Primary Accent (Amber/Gold)
          600: '#d97706', // Hover Accent
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        }
      },
      animation: {
        'fadeIn': 'fadeIn 0.5s ease-in',
        'slideUp': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

