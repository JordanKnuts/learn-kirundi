import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        hill: {
          DEFAULT: "#0F2620",
          surface: "#17352D",
          raised: "#1E4238",
          line: "#2A5749",
        },
        raffia: "#EDE4D0",
        straw: "#D9A441",
        cord: "#C0362C",
        sage: "#8FA79C",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mark: ["var(--font-mark)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        card: "14px",
      },
    },
  },
  plugins: [],
};

export default config;
