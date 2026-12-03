/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Couleurs alignées sur le logo USMA
        navy: { DEFAULT: '#173A6A', light: '#22508F', dark: '#0B2246', 950: '#06132A' },
        brand: { DEFAULT: '#2A7BC0', light: '#4C9AD8' },
        sky: { DEFAULT: '#BEE3F8', soft: '#EEF6FC' },
        accent: { DEFAULT: '#D0233C', dark: '#B01A31', soft: '#FDEEF0' },
        ink: '#0B1B33',
        whatsapp: '#25D366'
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'serif']
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(11, 27, 51, 0.12)',
        card: '0 1px 1px rgba(11,27,51,.03), 0 18px 40px -20px rgba(11,27,51,.18)',
        glow: '0 14px 34px -12px rgba(208, 35, 60, 0.5)'
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        pulseRing: { '0%': { transform: 'scale(1)', opacity: '0.55' }, '100%': { transform: 'scale(1.9)', opacity: '0' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        aurora: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(40px,-30px) scale(1.1)' },
          '66%': { transform: 'translate(-30px,20px) scale(0.95)' }
        },
        kenburns: { from: { transform: 'scale(1.08)' }, to: { transform: 'scale(1)' } },
        fadeUp: { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'none' } },
        wordIn: {
          from: { opacity: '0', transform: 'translateY(60%)', filter: 'blur(6px)' },
          to: { opacity: '1', transform: 'none', filter: 'blur(0)' }
        },
        shine: { from: { backgroundPosition: '200% 0' }, to: { backgroundPosition: '-200% 0' } },
        spinSlow: { to: { transform: 'rotate(360deg)' } }
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2.2s cubic-bezier(0.2, 0.6, 0.4, 1) infinite',
        marquee: 'marquee 40s linear infinite',
        aurora: 'aurora 18s ease-in-out infinite',
        kenburns: 'kenburns 2.4s cubic-bezier(0.2,0.7,0.2,1) both',
        'fade-up': 'fadeUp .6s cubic-bezier(0.2,0.7,0.2,1) both',
        'word-in': 'wordIn .7s cubic-bezier(0.2,0.7,0.2,1) both',
        shine: 'shine 6s linear infinite',
        'spin-slow': 'spinSlow 30s linear infinite'
      }
    }
  },
  plugins: []
}
