import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1f2933",
        muted: "#667085",
        line: "#d7dde4",
        paper: "#fbfaf7",
        soft: "#f1f7f4",
        mint: "#3c8d7a",
        "mint-dark": "#246456",
        coral: "#e87554",
        sun: "#f4b84a",
        blue: "#4f7da5",
      },
      boxShadow: {
        soft: "0 18px 50px rgba(31, 41, 51, 0.14)",
      },
      fontFamily: {
        sans: [
          "PingFang SC",
          "Microsoft YaHei",
          "Noto Sans SC",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [forms],
};

export default config;
