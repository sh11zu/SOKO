import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:  ['Ubuntu', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Metamorphous', 'Georgia', 'serif'],
        mono:  ['Space Grotesk', 'ui-sans-serif', 'sans-serif'],
      },
      colors: {
        bg: {
          DEFAULT: '#09090f',
          secondary: '#0d0d15',
          card: 'rgba(14,14,22,0.72)',
          elevated: 'rgba(20,20,32,0.80)',
          hover: '#22222e',
          border: '#2a2a3a',
        },
        accent: {
          DEFAULT: '#7c6af7',
          hover: '#9585f8',
          muted: 'rgba(124,106,247,0.20)',
          border: 'rgba(124,106,247,0.30)',
          crimson: '#c4445a',
          gold: '#c49a3a',
        },
        text: {
          primary: '#f0f0f4',
          secondary: '#9898ac',
          muted: '#5e5e72',
          disabled: '#3a3a4a',
        },
      },
      borderRadius: {
        lg: '0.625rem',
        xl: '0.875rem',
        '2xl': '1.25rem',
      },
      boxShadow: {
        card: '0 2px 8px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.02)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)',
        glow: '0 0 20px rgba(124,106,247,0.2)',
        'glow-sm': '0 0 12px rgba(124,106,247,0.15)',
        'glow-lg': '0 0 32px rgba(124,106,247,0.35)',
      },
      backdropBlur: {
        xs: '4px',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-left': {
          '0%': { opacity: '0', transform: 'translateX(-8px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'page-enter': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-out',
        'slide-in-left': 'slide-in-left 0.2s ease-out',
        'scale-in': 'scale-in 0.15s ease-out',
        'page-enter': 'page-enter 0.3s cubic-bezier(0.16,1,0.3,1) both',
      },
    },
  },
  plugins: [],
};
export default config;
