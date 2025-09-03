/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 14% 97%)',
        accent: 'hsl(130 80% 40%)',
        primary: 'hsl(230 70% 45%)',
        surface: 'hsl(0 0% 100%)',
        'text-primary': 'hsl(220 13% 18%)',
        'text-secondary': 'hsl(220 13% 48%)',
        dark: {
          bg: 'hsl(230 30% 8%)',
          surface: 'hsl(230 25% 12%)',
          'surface-2': 'hsl(230 20% 16%)',
          text: 'hsl(230 15% 85%)',
          'text-secondary': 'hsl(230 10% 65%)',
        }
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px',
      },
      spacing: {
        lg: '24px',
        md: '16px',
        sm: '8px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(220, 13%, 18%, 0.1)',
        'card-dark': '0 4px 12px hsla(230, 50%, 3%, 0.3)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-main': 'linear-gradient(135deg, hsl(280 100% 70%) 0%, hsl(250 100% 70%) 25%, hsl(220 100% 70%) 50%, hsl(190 100% 70%) 75%, hsl(160 100% 70%) 100%)',
      }
    },
  },
  plugins: [],
}