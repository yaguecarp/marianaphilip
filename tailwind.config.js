/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': "320px"
      },
      fontFamily: {
        primary: "var(--font-inter)",
        cinzel: "var(--font-cinzel)",
        poppins: "var(--font-poppins)",
        tangerine: "var(--font-tangerine)"
      },
      animation: {},
      keyframes: {},
      colors: {
        champagne: {
          50: "#faf6ee",
          100: "#f2e4ce",
          200: "#e7cfa7",
          300: "#ddba81",
          400: "#d3a55a",
          500: "#c79035",
          600: "#a1742a",
          700: "#7a5820",
          800: "#533c16",
          900: "#2d200b",

        },
      },
    },
  },
  plugins: [],
};
