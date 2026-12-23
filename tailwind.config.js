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
        slateInk: {
          primary: '#0F172A',
          body: '#475569',
          muted: '#64748B',
          surface: '#F7F9FB',
          border: '#E2E8F0',
        },
        accent: {
          DEFAULT: '#2C6585',
          hover: '#1E4B63',
          tint: '#EEF5F9',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
