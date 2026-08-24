export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        ink: '#101827',
        paper: '#F4F6F9',
        panel: '#FFFFFF',
        raised: '#EDF1F7',
        accent: '#F0651A',
        'accent-hover': '#ff8f4d',
        signal: '#2E74E0',
        'signal-dim': '#1D4F9E',
        muted: '#57667A',
        'muted-2': '#8695AA',
        border: '#DEE4EC',
      },
      borderRadius: {
        lg: '8px',
        xl: '10px',
        '2xl': '10px',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease forwards',
        'pulse-dot': 'pulseDot 1.5s ease-in-out infinite',
        'status-pulse': 'statusPulse 2s ease-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(16px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        pulseDot: {
          '0%, 100%': { transform: 'scale(1)', opacity: 1 },
          '50%': { transform: 'scale(1.4)', opacity: 0.6 },
        },
        statusPulse: {
          '0%': { boxShadow: '0 0 0 0 rgba(46, 116, 224, 0.5)' },
          '70%': { boxShadow: '0 0 0 7px rgba(46, 116, 224, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(46, 116, 224, 0)' },
        },
      },
    },
  },
  plugins: [],
}
