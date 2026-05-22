import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#18201f",
        teal: "#087f7a",
        lime: "#c7e66b",
        coral: "#e76551",
        fog: "#eef6f5",
        pearl: "#faf8f2"
      },
      boxShadow: {
        soft: "0 22px 60px rgba(24, 32, 31, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
