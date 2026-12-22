export function hashScroll(): ScrollIntoViewOptions {
  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return { behavior: reduce ? "auto" : "smooth" };
}
