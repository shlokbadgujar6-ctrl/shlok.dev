/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#050505',
        surface: '#0c0c0c',
        line: '#262626',
        bone: '#f4efe6',
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'sans-serif'],
        accent: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'line-up': {
          from: { transform: 'translateY(105%)' },
          to: { transform: 'translateY(0)' },
        },
        'page-in': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'image-in': {
          from: { opacity: '0', transform: 'scale(1.12)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        'bar-in': {
          from: { opacity: '0', transform: 'translateX(80px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        scan: {
          from: { top: '-5%' },
          to: { top: '105%' },
        },
        'slide-x': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(200%)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'curtain-out': {
          from: { transform: 'translateY(0)' },
          to: { transform: 'translateY(-100%)' },
        },
        'loader-line': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
      },
      animation: {
        'line-up': 'line-up 1s cubic-bezier(0.22, 1, 0.36, 1) both',
        'page-in': 'page-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.8s ease-out both',
        'image-in': 'image-in 1.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'bar-in': 'bar-in 1.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        scan: 'scan 9s linear infinite',
        'slide-x': 'slide-x 1.8s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
        'curtain-out': 'curtain-out 0.7s cubic-bezier(0.76, 0, 0.24, 1) 0.15s both',
        'loader-line': 'loader-line var(--loader-duration, 1.6s) linear both',
      },
    },
  },
  plugins: [],
};
