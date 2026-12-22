import { Box, Container, Grid, Heading, Text } from "@chakra-ui/react";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { CtaArrow, CtaButton } from "@/components/cta-button";
import { Reveal } from "@/components/reveal";
import { gradients } from "@/theme";

function usePausedWhenHidden<T extends Element>() {
  const ref = useRef<T>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let onscreen = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setRunning(onscreen && !document.hidden && !reduce.matches);

    const observer = new IntersectionObserver(
      ([entry]) => {
        onscreen = entry.isIntersecting;
        sync();
      },
      { rootMargin: "120px" },
    );
    observer.observe(node);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);

    return () => {
      reduce.removeEventListener("change", sync);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return { ref, running };
}

const HELIX_ROWS = 24;
const HELIX_TURNS = 1.5;
const HELIX_PERIOD = 9;
const HELIX_HALF_WIDTH = 62;
const PRIMARY = "var(--chakra-colors-brand-fg)";
const SECONDARY = "var(--chakra-colors-data-fg)";

function HeroGraphic() {
  const { ref, running } = usePausedWhenHidden<HTMLDivElement>();

  const rows = Array.from({ length: HELIX_ROWS }, (_, i) => {
    const phase = (i * HELIX_TURNS) / HELIX_ROWS;
    return {
      y: 40 + i * 14,
      restingScaleX: Math.cos(phase * 2 * Math.PI),
      delay: -phase * HELIX_PERIOD,
    };
  });

  return (
    <Box ref={ref} position="relative" aspectRatio="1" w="full" maxW="lg">
      <svg
        viewBox="0 0 400 400"
        style={{ position: "relative", width: "100%", height: "100%" }}
        role="img"
        aria-label="A rotating DNA double helix with variants being called along the sequence"
      >
        <defs>
          <linearGradient
            id="helix-strand"
            gradientUnits="userSpaceOnUse"
            x1={200 - HELIX_HALF_WIDTH}
            y1="0"
            x2={200 + HELIX_HALF_WIDTH}
            y2="0"
          >
            <stop offset="0" stopColor={PRIMARY} />
            <stop offset="1" stopColor={SECONDARY} />
          </linearGradient>
        </defs>

        <g fill="none" stroke="var(--chakra-colors-border-emphasized)" strokeWidth="1">
          <circle cx="200" cy="200" r="180" strokeDasharray="4 10" opacity="0.6" />
          <circle cx="200" cy="200" r="140" strokeDasharray="2 8" opacity="0.45" />
          <circle cx="200" cy="200" r="100" strokeDasharray="2 8" opacity="0.4" />
        </g>

        {rows.map((row, i) => (
          <g
            key={i}
            style={{
              transformBox: "view-box",
              transformOrigin: `200px ${row.y}px`,
              transform: `scaleX(${row.restingScaleX})`,
              animation: running
                ? `helix-phase ${HELIX_PERIOD}s ease-in-out ${row.delay}s infinite`
                : undefined,
            }}
          >
            <line
              x1={200 - HELIX_HALF_WIDTH}
              y1={row.y}
              x2={200 + HELIX_HALF_WIDTH}
              y2={row.y}
              stroke="url(#helix-strand)"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.55"
            />
            <circle cx={200 - HELIX_HALF_WIDTH} cy={row.y} r="4" fill={PRIMARY} />
            <circle cx={200 + HELIX_HALF_WIDTH} cy={row.y} r="4" fill={SECONDARY} />
          </g>
        ))}
      </svg>
    </Box>
  );
}

export function Hero() {
  return (
    <Box as="section" position="relative" overflow="hidden">
      <Box position="absolute" inset="0" bgImage={gradients.soft} />
      <Container maxW="7xl" px="6" position="relative">
        <Grid
          gap="12"
          py={{ base: "16", md: "24", lg: "28" }}
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
        >
          <Reveal immediate stagger display="flex" flexDirection="column" justifyContent="center">
            <Heading
              as="h1"
              fontSize={{ base: "2.125rem", md: "2.625rem", lg: "3.5rem" }}
              fontWeight="bold"
              lineHeight="1.1"
              letterSpacing="tight"
              color="fg"
            >
              The Precision Genomics Platform for{" "}
              <Box as="span" color="data.fg">
                Clinical Diagnostics
              </Box>
            </Heading>
            <Text
              mt="6"
              maxW="xl"
              lineHeight="1.625"
              fontSize={{ base: "md", md: "lg" }}
              color="fg.muted"
            >
              Transforming complex sequencing data into actionable clinical insights with
              cutting-edge bioinformatics and artificial intelligence.
            </Text>
            <Box mt="8" display="flex" flexWrap="wrap" gap="3">
              <CtaButton asChild>
                <Link to="/products/assure">
                  Explore Assure
                  <CtaArrow />
                </Link>
              </CtaButton>
              <CtaButton tone="outline" asChild>
                <a href="https://geneie.chat/" target="_blank" rel="noopener noreferrer">
                  Meet Geneie AI
                </a>
              </CtaButton>
            </Box>
          </Reveal>

          <Reveal
            immediate
            delay={160}
            position="relative"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <HeroGraphic />
          </Reveal>
        </Grid>
      </Container>
    </Box>
  );
}
