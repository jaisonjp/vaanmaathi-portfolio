/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb', // Primary Accent
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        surface: {
          light: '#FFFFFF',
          muted: '#F8FAFC',
          card: 'rgba(255, 255, 255, 0.85)',
          darkText: '#111827',
          secondaryText: '#6B7280',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        display: ['Outfit', 'Plus Jakarta Sans', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem', // 24px per spec
        '4xl': '2rem',
      },
      boxShadow: {
        'glass': '0 20px 40px -15px rgba(37, 99, 235, 0.07), 0 0 15px 0 rgba(0, 0, 0, 0.03)',
        'glass-hover': '0 25px 50px -12px rgba(37, 99, 235, 0.15), 0 0 20px 0 rgba(37, 99, 235, 0.1)',
        'glow': '0 0 30px rgba(37, 99, 235, 0.35)',
        'glow-lg': '0 0 50px rgba(37, 99, 235, 0.45)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.4, transform: 'scale(1)' },
          '50%': { opacity: 0.7, transform: 'scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
}
