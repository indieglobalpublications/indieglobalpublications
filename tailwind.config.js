/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A1128',
          light: '#1C2541',
        },
        gold: {
          DEFAULT: '#D4AF37',
          dark: '#B8860B',
        },
        slate: {
          DEFAULT: '#374151',
        },
        parchment: {
          DEFAULT: '#FCFBFA',
        },
        midnight: {
          DEFAULT: '#101D42',
          50: '#1a2d5e',
          100: '#162550',
          200: '#121e44',
          300: '#101D42',
          400: '#0d1836',
          500: '#0a132a',
        },
        emerald: {
          DEFAULT: '#10B981',
        },
        jade: {
          DEFAULT: '#00A86B',
          light: '#00d488',
        },
        espresso: {
          DEFAULT: '#1E110A',
          light: '#2D1B10',
          dark: '#0F0805',
        },
        silver: {
          DEFAULT: '#C0C0C0',
          50: '#e8e8e8',
          100: '#d8d8d8',
          200: '#c8c8c8',
          300: '#C0C0C0',
          400: '#a8a8a8',
          500: '#909090',
          600: '#787878',
        },
        glass: 'rgba(255,255,255,0.05)',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-heading)', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'navy-gradient': 'radial-gradient(circle at center, #1C2541, #0A1128)',
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
      },
      boxShadow: {
        'glass': '0 20px 50px -12px rgba(10, 17, 40, 0.05)',
        'glass-hover': '0 40px 80px -20px rgba(212, 175, 55, 0.1)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'count-up': 'countUp 2s ease-out forwards',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 3s infinite',
        'slow-zoom': 'slowZoom 30s linear infinite alternate',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0,168,107,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(0,168,107,0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1.15)' },
        },
      },
      screens: {
        'xs': '375px',
      },
    },
  },
  plugins: [],
};
