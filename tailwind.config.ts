import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: { 950: "#04101f", 900: "#07182b", 800: "#0a243d", 700: "#0e3355" },
        teal2: { 700: "#0b4a57", 600: "#0e5f6e", 500: "#12808f", 100: "#d9eef1" },
        gold: { 100: "#fbf3d5", 200: "#f3e2a0", 300: "#e8c766", 400: "#dbb33a", 500: "#c99a1d", 600: "#a87e14", 700: "#85620f" },
        cream: "#f7f5ee",
      },
      fontFamily: { sans: ["ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"] },
      boxShadow: { card: "0 10px 30px rgba(7,24,43,.10)", glow: "0 18px 50px rgba(201,154,29,.25)" },
    },
  },
  plugins: [],
};
export default config;
