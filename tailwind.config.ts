import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#111827",
          light: "#1f2937",
        },
        gold: "#c9a45c",
      },
    },
  },
};

export default config;
