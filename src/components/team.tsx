import { Box, Container, Heading, Image, Text } from "@chakra-ui/react";

import { Reveal } from "@/components/reveal";

const PEOPLE = [
  {
    name: "Praveen Roy",
    role: "CEO",
    img: "/team/praveen-roy.webp",
    width: 388,
    height: 560,
    credentials: ["BSMS, IISER-TVM", "M.Tech, Pondicherry University", "4+ years of AI/ML"],
    focus: "AI/ML development, product management, commercialization, finance and IP",
  },
  {
    name: "Ganesh Muthu",
    role: "COO",
    img: "/team/ganesh-muthu.webp",
    width: 422,
    height: 480,
    credentials: ["M.Sc, IBAB", "PhD at inStem-NCBS"],
    focus: "Clinical research, experiment design and validation",
  },
  {
    name: "Deepak Jena",
    role: "CSO",
    img: "/team/deepak-jena.webp",
    width: 440,
    height: 442,
    credentials: [
      "M.Sc, Pondicherry University",
      "Research Associate at CSIR-CCMB",
      "PhD at CSIR-ILS",
    ],
    focus: "Bioinformatics pipeline development and genomic data analysis",
  },
  {
    name: "Vishwanath K",
    role: "CTO",
    img: "/team/vishwanath-k.webp",
    width: 373,
    height: 512,
    credentials: ["M.Sc, IBAB", "7+ years in the bioinformatics industry"],
    focus: "Pipeline automation, AI integration and product engineering",
  },
];

const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";

const hoverBehaviour = {
  "@media (hover: hover) and (pointer: fine)": {
    "& .person": { transition: `opacity 250ms ${EASE}, scale 250ms ${EASE}` },
    "& .person img": { transition: `filter 250ms ${EASE}, scale 250ms ${EASE}` },
    "&:has(.person:hover) .person:not(:hover)": { opacity: 0.5, scale: "0.98" },
    "&:has(.person:hover) .person:not(:hover) img": { filter: "blur(3px)", scale: "1.06" },
    "& .person-focus": {
      position: "absolute",
      inset: "0 0 auto 0",
      margin: 0,
      padding: "1rem 1rem 2.75rem",
      borderRadius: "0.75rem 0.75rem 0 0",
      background:
        "linear-gradient(to bottom, color-mix(in oklab, var(--chakra-colors-bg) 97%, transparent), color-mix(in oklab, var(--chakra-colors-bg) 94%, transparent) 70%, transparent)",
      color: "var(--chakra-colors-fg)",
      opacity: 0,
      translate: "0 6px",
      pointerEvents: "none",
      transition: `opacity 200ms ${EASE}, translate 250ms ${EASE}`,
    },
    "& .person:hover .person-focus, & .person:focus-within .person-focus": {
      opacity: 1,
      translate: "none",
    },
  },
} as const;

export function Team() {
  return (
    <Box
      as="section"
      id="team"
      scrollMarginTop="16"
      borderTopWidth="1px"
      borderColor="border"
      bg="bg.subtle"
    >
      <Container maxW="6xl" px="6" py="20">
        <Heading
          as="h2"
          maxW="4xl"
          fontSize={{ base: "3xl", md: "4xl" }}
          fontWeight="bold"
          letterSpacing="tight"
          color="fg"
        >
          The team spans genetics, bioinformatics and AI/ML
        </Heading>
        <Reveal
          stagger
          as="ul"
          mt="10"
          display="grid"
          alignItems="start"
          columnGap={{ base: "4", md: "6" }}
          rowGap={{ base: "8", md: "6" }}
          gridTemplateColumns={{ base: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }}
          listStyle="none"
          css={hoverBehaviour}
        >
          {PEOPLE.map((p) => (
            <Box as="li" key={p.name} className="person" position="relative">
              <Box
                as="figure"
                position="relative"
                isolation="isolate"
                m="0"
                overflow="hidden"
                borderRadius="xl"
                bg="bg.panel"
              >
                <Image
                  src={p.img}
                  alt={`Portrait of ${p.name}`}
                  htmlWidth={p.width}
                  htmlHeight={p.height}
                  loading="lazy"
                  decoding="async"
                  display="block"
                  w="full"
                  aspectRatio="4 / 5"
                  objectFit="cover"
                  objectPosition="top"
                />
                <Box
                  as="figcaption"
                  position="absolute"
                  insetX="0"
                  bottom="0"
                  px="4"
                  pb="3.5"
                  pt="10"
                  bgImage="linear-gradient(to top, color-mix(in oklab, var(--chakra-colors-bg) 90%, transparent), color-mix(in oklab, var(--chakra-colors-bg) 70%, transparent), transparent)"
                >
                  <Heading
                    as="h3"
                    fontSize={{ base: "md", md: "lg" }}
                    fontWeight="semibold"
                    color="fg"
                  >
                    {p.name}
                  </Heading>
                  <Text
                    mt="1"
                    fontFamily="mono"
                    fontSize="xs"
                    letterSpacing="wider"
                    color="data.fg"
                  >
                    {p.role}
                  </Text>
                </Box>
              </Box>
              <Box
                as="ul"
                mt="3"
                display="grid"
                gap="1"
                fontSize="13.5px"
                color="fg.muted"
                listStyle="none"
              >
                {p.credentials.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </Box>
              <Text className="person-focus" mt="3" fontSize="sm" lineHeight="1.625" color="fg/80">
                {p.focus}
              </Text>
            </Box>
          ))}
        </Reveal>
      </Container>
    </Box>
  );
}
