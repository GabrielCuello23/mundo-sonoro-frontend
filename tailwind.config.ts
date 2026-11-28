import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b0d0b",
        cream: "#f4f3ec",
        lime: "#d8fa6d",
      },
    },
  },
  plugins: [],
};

export default config;
