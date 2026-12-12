import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      spacing: {
        "section-y": "var(--site-section-py)",
      },
      boxShadow: {
        "site-card": "var(--shadow-site-card)",
        "site-card-lg": "var(--shadow-site-card-lg)",
        "site-lift": "var(--shadow-site-lift)",
      },
      keyframes: {
        "holiday-breathe": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.045)" },
        },
        "holiday-fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "hero-drift": {
          "0%": { transform: "scale(1.08) translate(0, 0)" },
          "100%": { transform: "scale(1.16) translate(-3%, -2%)" },
        },
        "chat-pop": {
          "0%": { opacity: "0", transform: "translateY(8px) scale(0.96)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
      animation: {
        /* Novogodišnja hero slika: polako "diše" (uvećava se i smanjuje). */
        "holiday-breathe": "holiday-breathe 6s ease-in-out infinite",
        "holiday-fade-in": "holiday-fade-in 0.8s ease-out both",
        "hero-drift": "hero-drift 28s ease-in-out infinite alternate",
        "chat-pop": "chat-pop 0.28s ease-out both",
      },
      fontFamily: {
        sans: ["var(--font-lora)", "system-ui", "Segoe UI", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "Cambria", "serif"],
        "header-nav": [
          "var(--font-header-nav)",
          "system-ui",
          "Segoe UI",
          "sans-serif",
        ],
      },
      colors: {
        site: {
          canvas: "var(--site-canvas)",
          "surface-a": "var(--site-surface-a)",
          "surface-b": "var(--site-surface-b)",
          "surface-c": "var(--site-surface-c)",
          card: "var(--site-card)",
          ink: "var(--site-ink)",
          muted: "var(--site-muted)",
          subtle: "var(--site-subtle)",
          line: "var(--site-line)",
          border: "var(--site-border)",
          brand: "rgb(var(--site-brand-rgb) / <alpha-value>)",
          "brand-solid": "var(--site-brand)",
          "brand-hover": "var(--site-brand-hover)",
          "brand-muted": "var(--site-brand-muted)",
          "header-nav-light": "var(--site-header-nav-on-light)",
          "header-nav-hover": "var(--site-header-nav-hover)",
          "header-hero": "rgb(var(--site-header-link-on-hero-rgb) / <alpha-value>)",
          "header-caret": "var(--site-header-link-caret)",
        },
      },
    },
  },
  plugins: [],
};
export default config;
