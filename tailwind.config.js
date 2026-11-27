export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#000000', 900: '#0d0d0d', 800: '#161616', 700: '#1f1f1f', 600: '#2a2a2a', 500: '#383838' },
        brand: { 300: '#ff8a93', 400: '#ee3b4a', 500: '#d1202f', 600: '#a8131f', 700: '#7a0d16' },
      },
      fontFamily: { sans: ['"Schibsted Grotesk"', '"Noto Naskh Arabic"', 'system-ui', 'sans-serif'] },
      boxShadow: { glow: '0 0 24px -6px rgba(209,32,47,.7)' },
    },
  },
}
