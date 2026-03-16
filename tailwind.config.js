/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eefcfb',
          100: '#d7f7f4',
          200: '#aeece8',
          300: '#7eddd8',
          400: '#47c7c2',
          500: '#26ada9',
          600: '#178b8a',
          700: '#156f70',
          800: '#14585a',
          900: '#154b4c',
        },
      },
      boxShadow: {
        soft: '0 20px 60px -32px rgba(15, 23, 42, 0.35)',
      },
      backgroundImage: {
        'medical-grid':
          'radial-gradient(circle at top left, rgba(45, 212, 191, 0.14), transparent 28%), radial-gradient(circle at top right, rgba(59, 130, 246, 0.12), transparent 22%), linear-gradient(180deg, rgba(255,255,255,0.9), rgba(248,250,252,0.95))',
      },
    },
  },
  plugins: [],
};
