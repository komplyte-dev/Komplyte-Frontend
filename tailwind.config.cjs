/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    fontFamily: {
      sans: ["Inter", "system-ui", "sans-serif"], // yahan global font
    },
    extend: {
      animation: {
        scrollLiquid: "scrollLiquid 2s linear infinite",
      },
    },
  },
  plugins: [],
};
