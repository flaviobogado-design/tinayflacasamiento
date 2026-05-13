/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // ---- Sky palette ----
        // The whole site lives in this space: white horizon to soft sky,
        // with deep navy reserved for text and buttons.
        paper: '#ffffff',
        cloud: '#f5f8fb', // off-white with a cool tint
        mist:  '#e3ecf3', // pale blue
        sky:   '#c8dde9', // soft sky blue
        sea:   '#98b9ce', // deeper accent
        navy:  '#1f2a3d', // text + primary buttons

        // ---- Legacy aliases kept so existing classes still work ----
        bone:  '#f5f8fb', // = cloud
        ivory: '#e9eff5', // pale blue (slightly cooler than mist)
        stone: '#7a8aa0', // muted blue-grey, for eyebrow/secondary text
        ink:   '#1f2a3d', // = navy
        smoke: '#2c3a4e', // slightly lighter navy
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        editorial: '0.18em',
        wide2: '0.32em',
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      backgroundImage: {
        'sky-fade':   'linear-gradient(to bottom, #c8dde9 0%, #e3ecf3 45%, #f5f8fb 100%)',
        'sky-veil':   'linear-gradient(to bottom, rgba(31,42,61,0.18) 0%, rgba(31,42,61,0.02) 35%, rgba(31,42,61,0.55) 100%)',
        'mist-fade':  'linear-gradient(to bottom, #e3ecf3 0%, #f5f8fb 100%)',
        'paper-rise': 'linear-gradient(to top, #ffffff 0%, #e3ecf3 100%)',
      },
    },
  },
  plugins: [],
}
