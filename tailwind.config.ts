import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./features/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: "#071A2F",
        frost: "#DDF7FF",
        cyan: "#1FB6D9",
        steel: "#5B6B7D",
        graphite: "#17202A",
        success: "#1F9D62",
        urgent: "#E05243"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 60px rgb(7 26 47 / 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
