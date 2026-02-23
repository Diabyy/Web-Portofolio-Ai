module.exports = {
  content: ["./index.html", "./js/**/*.js"],
  theme: {
    extend: {
      colors: {
        base: '#070711',
        surface: '#0e0e1c',
        elevated: '#13132a',
        border: '#2d1f5e',
        'purple-soft': '#c084fc',
        'purple-mid': '#a855f7',
        'purple-dark': '#7c3aed',
        'cyan-neo': '#22d3ee',
        'text-bright': '#f0e6ff',
        'text-muted': '#8b7aa8',
      },
      fontFamily: {
        display: ['Orbitron', 'monospace'],
        mono: ['Share Tech Mono', 'monospace'],
      },
      boxShadow: {
        'neon-purple': '0 0 20px #c084fc, 0 0 40px #7c3aed55',
        'neon-cyan': '0 0 20px #22d3ee, 0 0 40px #22d3ee44',
        'card-glow': '0 0 30px #c084fc22, inset 0 0 30px #7c3aed11',
      },
      animation: {
        'glitch': 'glitch 3s infinite',
        'type-cursor': 'type-cursor 1s infinite',
        'border-spin': 'border-spin 4s linear infinite',
        'scanline': 'scanline 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-in-left': 'slide-in-left 0.5s ease-out',
        'slide-in-right': 'slide-in-right 0.5s ease-out',
        'slide-in-up': 'slide-in-up 0.5s ease-out',
      },
      keyframes: {
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '33%': { transform: 'translate(-5px, 2px)' },
          '66%': { transform: 'translate(5px, -2px)' },
        },
        'type-cursor': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        'border-spin': {
          '100%': { transform: 'rotate(360deg)' },
        },
        scanline: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '0 100%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: 1, filter: 'brightness(100%) blur(0px)' },
          '50%': { opacity: 0.8, filter: 'brightness(150%) blur(2px)' },
        },
        'slide-in-left': {
          '0%': { transform: 'translateX(-100%)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
        'slide-in-up': {
          '0%': { transform: 'translateY(20px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
      },
    },
  },
  plugins: [],
}
