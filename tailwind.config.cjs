/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1280px', // container-max: 1280px from reference
      },
    },
    extend: {
      colors: {
        // Exact colors from HTML reference
        'primary-fixed': '#d5e3ff',
        'on-primary': '#ffffff',
        'primary-fixed-dim': '#a7c8ff',
        'on-primary-fixed': '#001b3c',
        'on-primary-fixed-variant': '#1f477b',
        'secondary': '#815500',
        'secondary-fixed': '#ffddb2',
        'on-secondary': '#ffffff',
        'secondary-fixed-dim': '#ffb94c',
        'on-secondary-fixed': '#291800',
        'on-secondary-container': '#6d4700',
        'secondary-container': '#feb234',
        'tertiary': '#1c1c30',
        'on-tertiary': '#ffffff',
        'tertiary-fixed': '#e2e0fc',
        'on-tertiary-fixed': '#1a1a2e',
        'tertiary-fixed-dim': '#c6c4df',
        'on-tertiary-container': '#9a99b2',
        'error': '#ba1a1a',
        'on-error': '#ffffff',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',
        'background': '#f7f9fc',
        'on-background': '#191c1e',
        'surface': '#f7f9fc',
        'on-surface': '#191c1e',
        'surface-dim': '#d8dadd',
        'surface-bright': '#f7f9fc',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#f2f4f7',
        'surface-container': '#eceef1',
        'surface-container-high': '#e6e8eb',
        'surface-highest': '#e0e3e6',
        'surface-variant': '#e0e3e6',
        'on-surface-variant': '#43474f',
        'inverse-surface': '#2d3133',
        'inverse-on-surface': '#eff1f4',
        'surface-tint': '#3a5f94',
        'outline': '#737780',
        'outline-variant': '#c3c6d1',
      },
      borderRadius: {
        DEFAULT: '0.25rem', // from reference
        lg: '0.5rem',       // from reference
        xl: '0.75rem',      // from reference
        full: '9999px',     // from reference
      },
      spacing: {
        // Exact spacing from HTML reference
        'xs': '8px',
        'sm': '16px',
        'base': '4px',
        'md': '24px',
        'lg': '40px',
        'xl': '64px',
        'gutter': '24px',
        'container-max': '1280px',
      },
      fontFamily: {
        // Exact font families from HTML reference
        'body-lg': ['Inter'],
        'label-sm': ['Inter'],
        'headline-lg-mobile': ['Plus Jakarta Sans'],
        'body-md': ['Inter'],
        'label-md': ['Inter'],
        'headline-md': ['Plus Jakarta Sans'],
        'display': ['Plus Jakarta Sans'],
        'headline-lg': ['Plus Jakarta Sans'],
      },
      fontSize: {
        // Exact font sizes from HTML reference
        'body-lg': ['18px', { lineHeight: '1.6', fontWeight: '400' }],
        'label-sm': ['12px', { lineHeight: '1.2', fontWeight: '500' }],
        'headline-lg-mobile': ['28px', { lineHeight: '1.3', fontWeight: '700' }],
        'body-md': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'label-md': ['14px', { lineHeight: '1.2', letterSpacing: '0.01em', fontWeight: '600' }],
        'headline-md': ['24px', { lineHeight: '1.4', fontWeight: '600' }],
        'display': ['48px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-lg': ['32px', { lineHeight: '1.3', fontWeight: '700' }],
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'collapsible-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-collapsible-content-height)' },
        },
        'collapsible-up': {
          from: { height: 'var(--radix-collapsible-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'collapsible-down': 'collapsible-down 0.2s ease-out',
        'collapsible-up': 'collapsible-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};