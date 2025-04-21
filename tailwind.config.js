module.exports = {
    content: [
      "./src/**/*.{html,ts}",
    ],
    corePlugins: {
      preflight: false, // Disable Tailwind's base styles to prevent conflicts
    },
    theme: {
      extend: {},
    },
    plugins: [],
  }