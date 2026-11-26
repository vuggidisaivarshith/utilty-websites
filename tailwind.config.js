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
        brand: {
          bg: '#F7F6F2',         // Warm Ivory
          card: '#FFFFFF',       // Pure White
          text: '#172B3A',       // Ink Navy
          muted: '#52616B',      // Slate Grey
          accent: '#347568',     // Muted Teal
          accentHover: '#295C52', // Darker Teal for hover
          accentLight: '#EBF2F0', // Soft Teal Tint
          border: '#E9E7DF',     // Soft Stone
          borderDark: '#D5D2C7', // Darker Stone border
          success: '#34704F',    // Dark Green
          warning: '#A66A22',    // Warm Amber
          error: '#A53D3D',      // Muted Red
        },
        // Dark mode equivalents that maintain the same calm, mature editorial feel
        darkBrand: {
          bg: '#121A21',
          card: '#1A242D',
          text: '#F2F4F7',
          muted: '#94A3B8',
          accent: '#479585',
          accentHover: '#5BA999',
          accentLight: '#182E29',
          border: '#273541',
          borderDark: '#334454',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(23, 43, 58, 0.04)',
        'card': '0 1px 3px 0 rgba(23, 43, 58, 0.06), 0 1px 2px -1px rgba(23, 43, 58, 0.04)',
        'card-hover': '0 4px 12px 0 rgba(23, 43, 58, 0.08)',
      }
    },
  },
  plugins: [],
}
