/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
    './src/features/**/*.{js,jsx}',
    './src/providers/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        lab: {
          bg: '#0A0B0A',
          secondary: '#121412',
          surface: '#1B1E1A',
          blue: '#D49B54',
          cyan: '#F2C98A',
          amber: '#D49B54',
          gold: '#F2C98A',
          text: '#F5F1E8',
          muted: '#A39E93',
          border: '#2A2D28',
        },
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'sans-serif'],
        editorial: ['var(--font-cormorant)', 'serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      letterSpacing: {
        'ultra-wide': '0.28em',
        'lab-wide': '0.18em',
      },
      boxShadow: {
        'lab-glow': '0 0 40px -10px rgba(212, 155, 84, 0.42)',
        'cyan-glow': '0 0 32px -8px rgba(242, 201, 138, 0.34)',
      },
    },
  },
  plugins: [],
};
