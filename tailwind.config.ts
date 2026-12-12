import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        muted: "#64748b",
        canvas: "#f6f7fb",
        violet: "#6558e8"
      },
      boxShadow: {
        soft: "0 10px 35px rgba(20, 24, 50, 0.06)"
      }
    }
  },
  plugins: []
};
export default config;
