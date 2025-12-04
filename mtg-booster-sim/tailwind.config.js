/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#8B5CF6', // Purple
          dark: '#6D28D9',
          light: '#A78BFA',
        },
        accent: {
          cyan: '#06B6D4',
          gold: '#F59E0B',
          mythic: '#FF6B35', // Orange-red for mythic rares
        },
        background: {
          DEFAULT: '#0F172A', // Slate 900
          card: '#1E293B',    // Slate 800
          elevated: '#334155', // Slate 700
        },
        rarity: {
          common: '#1F2937',   // Gray 800
          uncommon: '#6B7280', // Gray 500
          rare: '#F59E0B',     // Amber 500
          mythic: '#EF4444',   // Red 500
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Cinzel', 'serif'],
      },
      animation: {
        'flip': 'flip 0.6s ease-in-out',
        'tear': 'tear 0.5s ease-out',
        'particle': 'particle 1.5s ease-out forwards',
      },
      keyframes: {
        flip: {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(180deg)' },
        },
        tear: {
          '0%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'scale(1.2) rotate(15deg)', opacity: '0' },
        },
        particle: {
          '0%': { transform: 'translate(0, 0)', opacity: '1' },
          '100%': { transform: 'translate(var(--tx), var(--ty))', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
