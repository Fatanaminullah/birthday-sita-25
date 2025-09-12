import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
          gold: '#f59e0b',
          coral: '#f97316',
          rose: '#e11d48',
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        // Converse-inspired theme colors
        primary: {
          DEFAULT: '#FF2D2D', // CDG Red
          50: '#FFF5F5',
          100: '#FFE5E5',
          200: '#FFCCCC',
          300: '#FF9999',
          400: '#FF6B6B',
          500: '#FF2D2D',
          600: '#E60012',
          700: '#CC0000',
          800: '#B30000',
          900: '#8B0000',
        },
        converse: {
          cream: '#F7F3E9',
          'cream-dark': '#F2EDE4',
          'cream-light': '#FAFAF7',
          red: '#FF2D2D',
          'red-soft': '#FF6B6B',
          'red-dark': '#E60012',
          black: '#000000',
          white: '#FFFFFF',
          sole: '#F2EDE4',
          'sole-light': '#F5F0E7',
        },
        romantic: {
          cream: '#F7F3E9',
          'cream-soft': '#F9F5F1',
          'cream-warm': '#F2EDE4',
          red: '#FF2D2D',
          'red-soft': '#FF6B6B',
          'red-muted': '#CC5555',
        }
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        'heading': ['Great Vibes', 'cursive'],
        'body': ['Poppins', 'sans-serif'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
        'sparkle': 'sparkle 1.5s ease-in-out infinite',
        'treasure-unlock': 'treasureUnlock 0.8s ease-out',
        'confetti-fall': 'confettiFall 3s ease-out',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #FF2D2D, 0 0 10px #FF2D2D, 0 0 15px #FF2D2D' },
          '100%': { boxShadow: '0 0 10px #FF2D2D, 0 0 20px #FF2D2D, 0 0 30px #FF2D2D' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0)' },
          '50%': { opacity: '1', transform: 'scale(1)' }
        },
        treasureUnlock: {
          '0%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
          '25%': { transform: 'scale(1.1) rotate(-5deg)' },
          '50%': { transform: 'scale(1.2) rotate(5deg)' },
          '75%': { transform: 'scale(1.1) rotate(-2deg)' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' }
        },
        confettiFall: {
          '0%': { transform: 'translateY(-100vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(360deg)', opacity: '0' }
        }
      }
    },
  },
  plugins: [],
};

export default config;
