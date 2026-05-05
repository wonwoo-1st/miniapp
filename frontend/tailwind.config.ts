import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8EE",
        bubblegum: "#FFB7C5",
        mint: "#C7E9D5",
        lavender: "#E6DDFF",
      },
      fontFamily: {
        diary: ["'Gaegu'", "'Comic Sans MS'", "cursive"],
      },
    },
  },
  plugins: [],
};

export default config;
