/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    fontFamily: {
      sans: ["Inter", "system-ui", "sans-serif"], // yahan global font
    },
    extend: {
      animation: {
        scrollLiquid: "scrollLiquid 2s linear infinite",
      },
      colors: {
        komplyte: {
          primary: "#3C2F27",
          secondary: "#D8B685",
          tertiary: "#EDE7DE",
          peach: "#F8704D",
          lime: "#4E751D",
          ginger: "#F7CE02",
          orange: "#ED5A00",
          blueberry: "#0397DF",
        },
      },
      fontFamily: {
        brand: ["Cormorant Garamond", "serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
