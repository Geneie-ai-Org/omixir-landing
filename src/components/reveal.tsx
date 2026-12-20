import { Box } from "@chakra-ui/react";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  as?: "div" | "section" | "ul" | "dl" | "li" | "p" | "span";
  delay?: number;
  y?: number;
  x?: number;
  immediate?: boolean;
  stagger?: boolean;
  id?: string;
  style?: CSSProperties;
} & Omit<React.ComponentProps<typeof Box>, "as" | "style">;

export function Reveal({
  children,
  as = "div",
  delay = 0,
  y = 14,
  x = 0,
  immediate = false,
  stagger = false,
  style,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || immediate) return;

    if (typeof IntersectionObserver === "undefined") {
      el.setAttribute("data-revealed", "");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.setAttribute("data-revealed", "");
        observer.disconnect();
      },
      { threshold: 0.05, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const revealVars = {
    "--reveal-delay": `${delay}ms`,
    "--reveal-y": `${y}px`,
    "--reveal-x": `${x}px`,
    ...style,
  } as CSSProperties;

  const attrs = {
    ...(stagger ? { "data-reveal-stagger": "" } : { "data-reveal": "" }),
    ...(immediate ? { "data-reveal-now": "" } : {}),
  };

  return (
    <Box as={as} ref={ref as React.Ref<never>} style={revealVars} {...attrs} {...rest}>
      {children}
    </Box>
  );
}
