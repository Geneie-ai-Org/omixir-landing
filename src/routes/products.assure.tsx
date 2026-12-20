import { Box, Container, Flex, Grid, Heading, Icon, Text } from "@chakra-ui/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Brain, Dna, FileCheck2, Layers, Users } from "lucide-react";

import { CtaArrow, CtaButton } from "@/components/cta-button";
import { CAPABILITY_ROW } from "@/components/home/sections";
import { Reveal } from "@/components/reveal";
import { hashScroll } from "@/lib/scroll";
import { gradients } from "@/theme";

export const Route = createFileRoute("/products/assure")({
  head: () => ({
    meta: [
      { title: "Assure — Prenatal & Rare Disease Genomic Diagnostics" },
      {
        name: "description",
        content:
          "Assure is Omixir's flagship genomics platform: comprehensive variant detection, orthogonal validation, and AI-assisted clinical reporting for prenatal and rare disease diagnostics.",
      },
      { property: "og:title", content: "Assure by Omixir" },
      { property: "og:description", content: "Clarity in prenatal and rare disease diagnostics." },
    ],
  }),
  component: AssurePage,
});

const CASES = [
  { g: "BRCA1", v: "c.5266dupC", t: "SNV", c: "Pathogenic" },
  { g: "DMD", v: "Exon 45–52 del", t: "CNV", c: "Pathogenic" },
  { g: "FMR1", v: "CGG (200+)", t: "Repeat", c: "Pathogenic" },
  { g: "MT-TL1", v: "m.3243A>G", t: "Mito", c: "Likely Path." },
  { g: "CFTR", v: "c.1521_1523del", t: "Indel", c: "Pathogenic" },
];

const CAPABILITIES = [
  {
    i: Layers,
    t: "Comprehensive variant detection",
    d: "SNVs, indels, CNVs, SVs, repeat expansions, and mitochondrial variants in one workflow.",
  },
  {
    i: Brain,
    t: "AI-assisted interpretation",
    d: "Machine learning models prioritize variants by pathogenicity and phenotype relevance.",
  },
  {
    i: FileCheck2,
    t: "Phenotype-driven prioritization",
    d: "HPO-based ranking aligns variant evidence with the patient's clinical presentation.",
  },
  {
    i: Users,
    t: "Indian population awareness",
    d: "GenomeIndia integration improves allele frequency accuracy for the Indian population.",
  },
  {
    i: Dna,
    t: "Clinical-grade reporting",
    d: "Population-aware, ACMG-aligned reports ready for clinical delivery.",
  },
];

function classificationColor(c: string) {
  if (c === "Pathogenic") return "signal.pathogenic";
  if (c.startsWith("Likely")) return "signal.likely";
  return "fg.muted";
}

function AssurePage() {
  return (
    <>
      <Box as="section" position="relative" overflow="hidden" bgImage={gradients.soft}>
        <Container maxW="7xl" px="6">
          <Grid
            gap="12"
            py={{ base: "20", md: "28" }}
            templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
          >
            <Reveal immediate stagger display="flex" flexDirection="column" justifyContent="center">
              <Flex
                w="fit-content"
                align="center"
                gap="2"
                borderRadius="full"
                borderWidth="1px"
                borderColor="border"
                bg="bg.panel"
                px="3"
                py="1"
                fontSize="xs"
                fontWeight="medium"
                color="data.fg"
              >
                <Icon boxSize="3.5">
                  <Dna strokeWidth={1.75} />
                </Icon>
                Flagship Platform
              </Flex>
              <Heading
                as="h1"
                mt="5"
                fontSize={{ base: "4xl", md: "5xl", lg: "6xl" }}
                fontWeight="bold"
                lineHeight="1.2"
                letterSpacing="tight"
                color="fg"
              >
                Assure: Clarity in prenatal & rare disease diagnostics.
              </Heading>
              <Text mt="6" maxW="xl" fontSize="lg" color="fg.muted">
                A highly accurate genomics platform for comprehensive SNV, Indel, CNV, and
                structural variant detection.
              </Text>
              <Box mt="8">
                <CtaButton asChild>
                  <Link to="/" hash="contact" hashScrollIntoView={hashScroll()}>
                    Request a Demo
                    <CtaArrow />
                  </Link>
                </CtaButton>
              </Box>
            </Reveal>

            <Reveal
              immediate
              delay={160}
              borderRadius="2xl"
              borderWidth="1px"
              borderColor="border"
              bg="bg.panel"
              p="6"
              boxShadow="0 25px 50px -12px rgb(0 0 0 / 0.3)"
            >
              <Flex
                align="center"
                justify="space-between"
                borderBottomWidth="1px"
                borderColor="border"
                pb="3"
              >
                <Text fontSize="sm" fontWeight="semibold" color="fg">
                  Assure · Case A-01823
                </Text>
                <Text
                  fontSize="xs"
                  fontWeight="medium"
                  color="data.fg"
                  bg="data.fg/12"
                  borderRadius="full"
                  px="2.5"
                  py="0.5"
                >
                  Validated
                </Text>
              </Flex>
              <Grid mt="4" templateColumns="repeat(3, 1fr)" gap="3" textAlign="center">
                {[
                  ["1,284", "Variants"],
                  ["42", "Prioritized"],
                  ["6", "Reported"],
                ].map(([n, l]) => (
                  <Box
                    key={l}
                    borderRadius="lg"
                    borderWidth="1px"
                    borderColor="border/70"
                    bg="bg.muted"
                    p="3"
                  >
                    <Text fontFamily="mono" fontSize="lg" fontWeight="bold" color="data.fg">
                      {n}
                    </Text>
                    <Text mt="0.5" fontSize="10px" color="fg.muted">
                      {l}
                    </Text>
                  </Box>
                ))}
              </Grid>
              <Box mt="4" display="grid" gap="2">
                {CASES.map((r) => (
                  <Grid
                    key={r.g}
                    templateColumns="repeat(12, 1fr)"
                    alignItems="center"
                    gap="2"
                    borderRadius="md"
                    borderWidth="1px"
                    borderColor="border/70"
                    bg="bg.muted"
                    px="3"
                    py="2"
                    fontSize="xs"
                  >
                    <Text gridColumn="span 3" fontFamily="mono" fontWeight="semibold" color="fg">
                      {r.g}
                    </Text>
                    <Text gridColumn="span 4" fontFamily="mono" color="fg.muted">
                      {r.v}
                    </Text>
                    <Text gridColumn="span 2" fontSize="10px" color="fg.muted">
                      {r.t}
                    </Text>
                    <Text
                      gridColumn="span 3"
                      textAlign="right"
                      fontWeight="medium"
                      color={classificationColor(r.c)}
                    >
                      {r.c}
                    </Text>
                  </Grid>
                ))}
              </Box>
            </Reveal>
          </Grid>
        </Container>
      </Box>

      <Container as="section" maxW="6xl" px="6" py="20">
        <Heading
          as="h2"
          fontSize={{ base: "3xl", md: "4xl" }}
          fontWeight="bold"
          letterSpacing="tight"
          color="fg"
        >
          Platform capabilities
        </Heading>
        <Reveal stagger as="dl" mt="10" borderTopWidth="1px" borderColor="border">
          {CAPABILITIES.map(({ i: IconCmp, t, d }) => (
            <Box key={t} {...CAPABILITY_ROW}>
              <Icon boxSize="5" flexShrink={0} color="data.fg" translate={{ xl: "0 2px" }}>
                <IconCmp strokeWidth={1.5} aria-hidden />
              </Icon>
              <Box as="dt" fontSize="md" fontWeight="semibold" color="fg">
                {t}
              </Box>
              <Box as="dd" fontSize="sm" lineHeight="1.625" color="fg.muted">
                {d}
              </Box>
            </Box>
          ))}
        </Reveal>
      </Container>
    </>
  );
}
