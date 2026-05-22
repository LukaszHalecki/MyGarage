/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      fontFamily: {
        sans: ['PlusJakartaSans_400Regular'],
        'sans-medium': ['PlusJakartaSans_500Medium'],
        'sans-semibold': ['PlusJakartaSans_600SemiBold'],
        'sans-bold': ['PlusJakartaSans_700Bold'],
      },
      colors: {
        app: {
          bg: '#0A0A0A',
          surface: '#141414',
          'surface-elevated': '#1C1C1C',
          border: '#262626',
          'border-subtle': '#1E1E1E',
          'text-primary': '#F5F5F5',
          'text-secondary': '#A3A3A3',
          'text-tertiary': '#525252',
          accent: '#3B82F6',
          success: '#34D399',
          warning: '#FBBF24',
          danger: '#F87171',
        },
        garage: {
          bg: '#0A0A0A',
          card: '#141414',
          border: '#262626',
          accent: '#3B82F6',
          text: '#F5F5F5',
          muted: '#A3A3A3',
          dim: '#525252',
          success: '#34D399',
          warning: '#FBBF24',
          danger: '#F87171',
          primary: '#3B82F6',
          dark: '#0A0A0A',
        },
      },
    },
  },
  plugins: [],
};
