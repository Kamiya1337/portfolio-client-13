/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FFF8F6',
        paper: '#FFFDFB',
        taupe: '#FFE9E5',
        beige: '#FFE2DD',
        charcoal: '#2B1613',
        obsidian: '#422A26',
        'dark-surface': '#574146',
        'muted-dark': '#574146',
        'muted-light': '#FFEDEA',
        peach: '#FFAB91',
        coral: '#F06292',
        rose: '#AB2C5D',
        blush: '#FFF0EE',
        mint: '#E8F5E9',
        leaf: '#38A443',
        'mint-strong': '#72DD74',
        'border-light': '#DDBFC5',
        'border-dark': 'rgba(255, 231, 226, 0.18)',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      spacing: {
        sidebar: '256px',
        'section-gap': '5rem',
      },
    },
  },
  plugins: [],
};
