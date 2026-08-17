/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Core brand
        'brand-maroon': '#8B0000',
        'brand-saffron': '#FF9933',
        'brand-blue': '#1E3A8A',
        'brand-gold': '#FFD700',
        // Eventra Dark System
        'ev-void': '#07090F',
        'ev-base': '#0C0F1A',
        'ev-surface': '#111827',
        'ev-card': '#161D2E',
        'ev-card2': '#1A2235',
        'ev-border': '#1E2D45',
        'ev-border2': '#253350',
        // Accent palette
        'ev-violet': '#7C3AED',
        'ev-indigo': '#4F46E5',
        'ev-cyan': '#06B6D4',
        'ev-emerald': '#10B981',
        'ev-rose': '#F43F5E',
        'ev-amber': '#F59E0B',
        'ev-pink': '#EC4899',
        'ev-orange': '#F97316',
        // Legacy (keep for compatibility)
        'dark-bg': '#0C0F1A',
        'dark-card': '#161D2E',
      },
      fontFamily: {
        heading: ['"Syne"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'radar-ping': 'radarPing 2s ease-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'timeline-grow': 'timelineGrow 0.8s ease-out forwards',
        'marquee': 'marquee 30s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
        'breathe': 'breathe 3s ease-in-out infinite',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '1', filter: 'drop-shadow(0 0 6px currentColor)' },
          '50%': { opacity: '0.6', filter: 'drop-shadow(0 0 20px currentColor)' },
        },
        radarPing: {
          '0%': { transform: 'scale(0.8)', opacity: '0.8' },
          '100%': { transform: 'scale(2.5)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        timelineGrow: {
          '0%': { height: '0', opacity: '0' },
          '100%': { height: '100%', opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.7' },
          '50%': { transform: 'scale(1.08)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(var(--tw-gradient-stops))',
        'ev-mesh': 'radial-gradient(at 40% 20%, rgba(124,58,237,0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(79,70,229,0.1) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(6,182,212,0.08) 0px, transparent 50%)',
        'shimmer-gradient': 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%)',
      },
      boxShadow: {
        'ev-glow': '0 0 30px rgba(124,58,237,0.3)',
        'ev-glow-sm': '0 0 15px rgba(124,58,237,0.2)',
        'ev-gold': '0 0 25px rgba(255,215,0,0.25)',
        'ev-saffron': '0 0 20px rgba(255,153,51,0.3)',
        'card-hover': '0 20px 60px rgba(0,0,0,0.5)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
}
