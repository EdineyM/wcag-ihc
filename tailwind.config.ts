import type { Config } from "tailwindcss";

/**
 * Paleta do seminário (alto contraste / acessível).
 * Combinações usadas respeitam contraste AAA (>= 7:1) para texto:
 *  - ink (#0A0A0A) sobre paper (#FFFFFF) -> ~20:1
 *  - paper sobre ink -> ~20:1
 *  - ink sobre accent (#FFD400) -> ~16:1
 *  Regra de ouro: amarelo NUNCA como texto sobre fundo claro.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0A",
        "ink-soft": "#1F1F1F",
        paper: "#FFFFFF",
        surface: "#F5F5F5",
        accent: "#FFD400",
        "accent-deep": "#E6BE00",
        success: "#2E7D32",
        danger: "#C62828",
        muted: "#5C5C5C",
        line: "#D1D1D1",
        codebg: "#121212",
      },
      borderRadius: {
        card: "16px",
      },
    },
  },
  plugins: [],
};

export default config;
