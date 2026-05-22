/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    // @tailwindcss/postcss is included in tailwindcss@^4.0.0
    // but we're installing it separately for compatibility
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
};

export default config;