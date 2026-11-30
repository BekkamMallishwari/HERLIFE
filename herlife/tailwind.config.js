/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"DM Sans"', 'Inter', 'sans-serif'],
      },
      colors: {
        // Primary Peony Palette
        'dark-peony': '#4A0818',
        'hot-pink': '#F070A8',
        'deep-rose': '#780830',
        'pale-pink': '#F8A8CC',
        'peony-red': '#B01050',
        'petal-blush': '#FCD4E6',
        'vivid-peony': '#D84080',
        'petal-white': '#FFF0F6',
        // Wine-to-Blush
        'deep-wine': '#4B0F1E',
        'wine-rose': '#6D1D32',
        'berry-wine': '#8E2B44',
        'rose-berry': '#B23C59',
        'peony-coral': '#CC5671',
        'soft-pink-rose': '#E07A94',
        'blush-mist': '#F7D6DC',
        // Additional
        'deepest-wine': '#2C0415',
        'muted-mauve': '#B175A5',
        'soft-rose': '#EE9FB3',
        'dark-red': '#720008',
        // Emergency
        emergency: '#CC0000',
      },
      borderRadius: {
        pill: '9999px',
        card: '20px',
        'card-sm': '14px',
      },
      backdropBlur: {
        xs: '4px',
        glass: '20px',
        'glass-heavy': '28px',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(74,8,24,0.10), inset 0 1px 0 rgba(255,255,255,0.6)',
        'glass-dark': '0 8px 32px rgba(74,8,24,0.30)',
        soft: '0 4px 20px rgba(120,8,48,0.15)',
        emergency: '0 0 0 4px rgba(204,0,0,0.3)',
      },
      animation: {
        'luna-idle': 'lunaIdle 3s ease-in-out infinite',
        'luna-wave': 'lunaWave 0.6s ease-in-out 4',
        'luna-bounce': 'lunaBounce 0.5s ease-in-out',
        'luna-celebrate': 'lunaCelebrate 1s ease-in-out',
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        lunaIdle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        lunaWave: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(25deg)' },
          '75%': { transform: 'rotate(-10deg)' },
        },
        lunaBounce: {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.15)' },
          '70%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
        lunaCelebrate: {
          '0%': { transform: 'scale(1) rotate(0deg)' },
          '25%': { transform: 'scale(1.2) rotate(-10deg)' },
          '50%': { transform: 'scale(1.15) rotate(10deg)' },
          '75%': { transform: 'scale(1.1) rotate(-5deg)' },
          '100%': { transform: 'scale(1) rotate(0deg)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.9)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
    },
  },
  plugins: [],
};
