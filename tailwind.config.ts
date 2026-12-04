import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#070708",
        panel: "#101012",
        raised: "#161618",
        signal: "#FF2A2A",
        ivory: "#F4F4F5",
        mute: "#9A9AA3",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        page: "1180px",
      },
      boxShadow: {
        glow: "0 0 80px rgba(228, 196, 138, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
