/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Couleurs alignées sur le logo USMA
        navy: {
          DEFAULT: '#173A6A',
          light: '#22508F',
          dark: '#0B2246',
          950: '#07162F'
        },
        brand: {
          DEFAULT: '#2A7BC0',
          light: '#4C9AD8'
        },
        sky: {
          DEFAULT: '#BEE3F8',
          soft: '#EAF5FC'
        },
        accent: {
          DEFAULT: '#D0233C',
          dark: '#B01A31',
          soft: '#FDECEF'
        },
        whatsapp: '#25D366'
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(23, 58, 106, 0.18)',
        card: '0 1px 2px rgba(16,24,40,.04), 0 12px 32px -12px rgba(23,58,106,.16)',
        glow: '0 20px 50px -15px rgba(208, 35, 60, 0.45)'
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        pulseRing: {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.8)', opacity: '0' }
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2s cubic-bezier(0.2, 0.6, 0.4, 1) infinite'
      }
    }
  },
  plugins: []
}
