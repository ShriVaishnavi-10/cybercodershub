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
          dark:    '#0A2463',
          mid:     '#1565C0',
          light:   '#1E88E5',
          accent:  '#00B4D8',
          'accent-light': '#90E0EF',
        },
        surface: {
          DEFAULT: '#F5F8FF',
          subtle:  '#EBF2FF',
          card:    '#FFFFFF',
        },
        text: {
          primary:   '#0D1B3E',
          secondary: '#3D5A80',
          muted:     '#7B9AB2',
        },
        border: {
          light: '#E0EAFF',
          mid:   '#B8D0F0',
        },
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        body:    ['Inter', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'grad-primary': 'linear-gradient(135deg, #0A2463 0%, #1565C0 50%, #1E88E5 100%)',
        'grad-accent':  'linear-gradient(135deg, #00B4D8 0%, #1E88E5 100%)',
        'grad-hero':    'linear-gradient(135deg, #EBF2FF 0%, #DDEEFF 50%, #F5F8FF 100%)',
        'grad-surface': 'linear-gradient(180deg, #F5F8FF 0%, #FFFFFF 100%)',
      },
      boxShadow: {
        'brand-sm': '0 2px 12px rgba(10,36,99,0.06)',
        'brand-md': '0 8px 32px rgba(10,36,99,0.10)',
        'brand-lg': '0 20px 60px rgba(10,36,99,0.15)',
        'brand-xl': '0 32px 80px rgba(10,36,99,0.20)',
        'glow':     '0 0 40px rgba(30,136,229,0.25)',
        'glow-btn': '0 8px 30px rgba(30,136,229,0.45)',
      },
      borderRadius: {
        'xl2': '20px',
        'xl3': '32px',
      },
      animation: {
        'float':        'float 6s ease-in-out infinite',
        'float-slow':   'float 10s ease-in-out infinite',
        'float-rev':    'float-rev 8s ease-in-out infinite',
        'pulse-dot':    'pulse-dot 2s infinite',
        'blink':        'blink 0.8s step-end infinite',
        'slide-track':  'slide-track 25s linear infinite',
        'scroll-wheel': 'scroll-wheel 2s ease-in-out infinite',
        'spin-slow':    'spin 0.7s linear infinite',
        'fade-in-up':   'fadeInUp 0.7s ease both',
        'scale-in':     'scaleIn 0.5s ease',
        'orbit':        'orbit 8s linear infinite',
        'float-grid':   'float-grid 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-12px)' },
        },
        'float-rev': {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(12px)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInLeft: {
          from: { opacity: '0', transform: 'translateX(-30px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInRight: {
          from: { opacity: '0', transform: 'translateX(30px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.9)' },
          to:   { opacity: '1', transform: 'scale(1)' },
        },
        'pulse-dot': {
          '0%,100%': { transform: 'scale(1)',   opacity: '1' },
          '50%':     { transform: 'scale(1.5)', opacity: '0.6' },
        },
        blink: {
          '0%,100%': { opacity: '1' },
          '50%':     { opacity: '0' },
        },
        'slide-track': {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'scroll-wheel': {
          '0%,100%': { transform: 'translateY(0)',   opacity: '1' },
          '50%':     { transform: 'translateY(10px)', opacity: '0.3' },
        },
        'float-grid': {
          '0%':   { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(60px)' },
        },
        orbit: {
          from: { transform: 'rotate(0deg) translateX(80px) rotate(0deg)' },
          to:   { transform: 'rotate(360deg) translateX(80px) rotate(-360deg)' },
        },
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
