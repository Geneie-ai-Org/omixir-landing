import { createSystem, defaultConfig, defineConfig, defineRecipe } from "@chakra-ui/react";

export const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

export const gradients = {
  brand:
    "linear-gradient(135deg, oklch(0.46 0.2 268) 0%, oklch(0.5 0.19 254) 55%, oklch(0.48 0.14 210) 100%)",
  soft: "radial-gradient(ellipse 90% 70% at 50% 0%, oklch(0.21 0.05 258) 0%, oklch(0.145 0.022 262) 55%, oklch(0.11 0.014 262) 100%)",
};

const button = defineRecipe({
  base: {
    transitionProperty: "background-color, border-color, color, opacity, scale",
    transitionDuration: "fast",
    transitionTimingFunction: "ease-out",
    _active: { scale: "0.97" },
  },
  variants: {
    size: {
      md: { h: { base: "11", md: "10" } },
      lg: { h: "11" },
    },
  },
});

const config = defineConfig({
  globalCss: {
    html: { colorScheme: "dark", scrollBehavior: "auto" },
    body: {
      bg: "bg",
      color: "fg",
      fontFamily: "body",
    },
    "h1, h2, h3, h4, h5, h6": { fontFamily: "heading", letterSpacing: "-0.02em" },
    ":focus-visible": {
      outline: "2px solid",
      outlineColor: "brand.fg",
      outlineOffset: "2px",
    },
  },
  theme: {
    breakpoints: { sm: "40rem", md: "48rem", lg: "64rem", xl: "80rem", "2xl": "96rem" },
    tokens: {
      fonts: {
        heading: { value: "'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif" },
        body: { value: "'Inter', ui-sans-serif, system-ui, sans-serif" },
        mono: { value: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace" },
      },
      radii: {
        sm: { value: "0.375rem" },
        md: { value: "0.5rem" },
        lg: { value: "0.625rem" },
        xl: { value: "0.875rem" },
        "2xl": { value: "1.125rem" },
        "3xl": { value: "1.375rem" },
      },
      easings: {
        "ease-out": { value: EASE_OUT },
        "ease-in-out": { value: "cubic-bezier(0.77, 0, 0.175, 1)" },
        drawer: { value: "cubic-bezier(0.32, 0.72, 0, 1)" },
      },
    },
    keyframes: {
      "reveal-in": {
        from: { opacity: 0, transform: "translate3d(var(--reveal-x), var(--reveal-y), 0)" },
      },
      "reveal-fade": { from: { opacity: 0 } },
      "swap-in": {
        from: { opacity: 0, transform: "translateY(6px)" },
        to: { opacity: 1, transform: "none" },
      },
      "helix-phase": {
        "0%, 100%": { transform: "scaleX(1)" },
        "50%": { transform: "scaleX(-1)" },
      },
    },
    semanticTokens: {
      colors: {
        bg: {
          DEFAULT: { value: "oklch(0.11 0.014 262)" },
          subtle: { value: "oklch(0.145 0.016 262)" },
          muted: { value: "oklch(0.135 0.016 262)" },
          panel: { value: "oklch(0.175 0.018 262)" },
          emphasized: { value: "oklch(0.205 0.02 262)" },
        },
        fg: {
          DEFAULT: { value: "oklch(0.97 0.005 250)" },
          muted: { value: "oklch(0.73 0.022 258)" },
          subtle: { value: "oklch(0.73 0.022 258)" },
        },
        border: {
          DEFAULT: { value: "oklch(0.28 0.02 262)" },
          muted: { value: "oklch(0.28 0.02 262)" },
          emphasized: { value: "oklch(0.4 0.025 262)" },
        },
        brand: {
          solid: { value: "oklch(0.5 0.19 264)" },
          contrast: { value: "oklch(0.99 0.005 250)" },
          fg: { value: "oklch(0.66 0.19 264)" },
          muted: { value: "oklch(0.3 0.08 264)" },
          subtle: { value: "oklch(0.22 0.05 264)" },
          emphasized: { value: "oklch(0.4 0.13 264)" },
          focusRing: { value: "oklch(0.66 0.19 264)" },
        },
        data: {
          solid: { value: "oklch(0.78 0.12 200)" },
          contrast: { value: "oklch(0.14 0.02 262)" },
          fg: { value: "oklch(0.78 0.12 200)" },
          muted: { value: "oklch(0.3 0.05 200)" },
          subtle: { value: "oklch(0.22 0.035 200)" },
          emphasized: { value: "oklch(0.4 0.07 200)" },
          focusRing: { value: "oklch(0.78 0.12 200)" },
        },
        signal: {
          pathogenic: { value: "oklch(0.72 0.16 25)" },
          likely: { value: "oklch(0.8 0.13 68)" },
        },
        error: { DEFAULT: { value: "oklch(0.7 0.19 25)" } },
      },
    },
    recipes: { button },
  },
});

export const system = createSystem(defaultConfig, config);
