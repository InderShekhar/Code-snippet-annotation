/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    fontFamily: {
      'sans': ['Poppins', 'Inter', 'sans-serif'],
      'mono': ['JetBrains Mono', 'monospace']
    },
    extend: {
      animation: {
        'swipe-up-in': 'swipeUpIn 0.45s cubic-bezier(.68,-0.55,.27,1.55)',
        'fade-in': 'fadeIn 0.3s ease-out',
        'spin-slow': 'spin 6s linear infinite',
        'float': 'float 3s ease-in-out infinite'
      },
      keyframes: {
        swipeUpIn: {
          '0%': { transform: 'translateY(60%) scale(0.95)', opacity: '0' },
          '50%': { transform: 'translateY(-5%) scale(1.05)', opacity: '1' },
          '100%': { transform: 'translateY(0) scale(1)', opacity: '1' }
        },
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      }
    }
  },
  plugins: [],
}
