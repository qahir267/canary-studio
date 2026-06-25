import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        charcoal: "#0d0d0f",
        smoke: "#141417",
        lime: "#c8ff3d",
        magenta: "#ff2faf",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(200,255,61,0.12), 0 16px 48px rgba(0,0,0,0.45), 0 0 36px rgba(200,255,61,0.08)",
        card: "0 18px 50px rgba(0, 0, 0, 0.4)",
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at top, rgba(200,255,61,0.08), transparent 28%), linear-gradient(135deg, rgba(255,255,255,0.05), transparent 55%)",
      },
      fontFamily: {
        sans: ['"SF Pro Display"', '"Segoe UI"', "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
