/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,js}',
  ],
  theme: {
    extend: {
      // Customizations for colors, spacing, typography, etc., go here
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}