import { Global } from "@emotion/react";

import { EASE_OUT } from "@/theme";

const HIDDEN =
  ".js [data-reveal]:not([data-revealed]):not([data-reveal-now]), .js [data-reveal-stagger]:not([data-revealed]):not([data-reveal-now]) > *";
const STAGGER_DELAYS: [string, string][] = [
  ["1", "0ms"],
  ["2", "60ms"],
  ["3", "120ms"],
  ["4", "180ms"],
  ["5", "220ms"],
  ["6", "260ms"],
  ["7", "290ms"],
  ["n + 8", "320ms"],
];

export function Motion() {
  return (
    <Global
      styles={{
        body: { WebkitFontSmoothing: "antialiased" },
        "@media (prefers-reduced-motion: no-preference)": {
          [HIDDEN]: { opacity: 0 },
          ".js [data-reveal][data-revealed], .js [data-reveal][data-reveal-now]": {
            animation: `reveal-in 400ms ${EASE_OUT} var(--reveal-delay) backwards`,
          },
          ".js [data-reveal-stagger][data-revealed] > *, .js [data-reveal-stagger][data-reveal-now] > *":
            { animation: `reveal-in 400ms ${EASE_OUT} backwards` },
          ...Object.fromEntries(
            STAGGER_DELAYS.map(([n, d]) => [
              `.js [data-reveal-stagger][data-reveal-now] > *:nth-child(${n})`,
              { animationDelay: d },
            ]),
          ),
        },
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": {
            transitionProperty:
              "opacity, color, background-color, border-color, visibility !important",
          },
          [HIDDEN]: { opacity: 0 },
          ".js [data-reveal][data-revealed], .js [data-reveal][data-reveal-now], .js [data-reveal-stagger][data-revealed] > *, .js [data-reveal-stagger][data-reveal-now] > *":
            { animation: `reveal-fade 200ms ${EASE_OUT} backwards` },
        },
      }}
    />
  );
}
