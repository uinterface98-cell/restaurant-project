/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        k: {
          dark:   '#160C08',
          choc:   '#2E1810',
          choc2:  '#3D2114',
          amber:  '#C8922A',
          al:     '#E5AD3C',
          bronze: '#8B5E1A',
          oak:    '#F0DCBA',
          muted:  '#C8A87E',
          dim:    '#A08060',
        }
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        caps:    ['Cinzel', 'serif'],
        body:    ['Raleway', 'sans-serif'],
      },
      backgroundImage: {
        'gold':    'linear-gradient(135deg, #E5AD3C, #C8922A, #8B5E1A)',
        'gold-h':  'linear-gradient(135deg, #EFB940, #D4982D, #9B6B1E)',
        'dark-r':  'radial-gradient(ellipse 80% 60% at 50% 55%, rgba(140,82,31,0.2) 0%, transparent 68%)',
      },
      letterSpacing: {
        widest2: '0.18em',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      boxShadow: {
        'amber-sm':  '0 4px 16px rgba(200,146,42,0.18)',
        'amber-md':  '0 8px 28px rgba(200,146,42,0.28)',
        'amber-lg':  '0 12px 40px rgba(200,146,42,0.38)',
        'card':      'inset 0 0 40px rgba(0,0,0,0.5), 0 8px 32px rgba(0,0,0,0.5)',
        'deep':      '0 24px 64px rgba(0,0,0,0.7)',
      }
    }
  },
  plugins: []
};
