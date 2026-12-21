import { Box, Container, Flex, Grid, Heading, Icon, Image, Text } from "@chakra-ui/react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Baby,
  Building2,
  Cloud,
  Cpu,
  Database,
  FlaskConical,
  GitBranch,
  GraduationCap,
  HeartPulse,
  Layers,
  Microscope,
  Pill,
  ShieldCheck,
} from "lucide-react";
import type { ReactNode } from "react";

import { AssureVisual, GeneieVisual } from "@/components/home/visuals";
import { Reveal } from "@/components/reveal";
import { gradients } from "@/theme";

const BG = { teal: "/bg1.png", ember: "/bg2.png", violet: "/bg3.png" };

const SPECIALTIES = [
  {
    t: "Single nucleotide variants (SNVs)",
    col: { sm: "span 2", lg: "span 2" },
    row: { lg: "span 2" },
    feature: true,
    bg: BG.violet,
  },
  { t: "Insertions & deletions (Indels)", col: { lg: "span 2" }, bg: BG.teal },
  { t: "Copy number variants (CNVs)", bg: BG.ember },
  { t: "Structural variants (SVs)", bg: BG.violet },
  { t: "Repeat expansions", bg: BG.teal },
  { t: "Mitochondrial variants", bg: BG.ember },
  { t: "Complex genomic rearrangements", col: { lg: "span 2" }, bg: BG.teal },
  { t: "Phenotype-driven prioritization", col: { lg: "span 2" }, bg: BG.violet },
  { t: "Population-aware clinical reporting", col: { lg: "span 2" }, bg: BG.ember },
];

const sectionTitle = {
  fontSize: { base: "3xl", md: "4xl" },
  fontWeight: "bold",
  letterSpacing: "tight",
  lineHeight: "1.2",
  color: "fg",
} as const;

const SHADOW = "0 10px 15px -3px rgb(0 0 0 / 0.2)";

export function Stats() {
  return (
    <Box as="section" borderYWidth="1px" borderColor="border" bg="bg.subtle">
      <Reveal
        stagger
        maxW="7xl"
        mx="auto"
        display="grid"
        gridTemplateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }}
        borderColor="border"
        css={{
          "& > * + *": { borderLeftWidth: "1px", borderColor: "var(--chakra-colors-border)" },
        }}
      >
        {[
          { k: "SNV | Indel | CNV | SV", v: "Variant Coverage" },
          { k: "AI-Assisted", v: "Interpretation" },
          {
            k: "Global Diagnostic Standards",
            v: "Worldwide applicability for precision medicine",
          },
          { k: "Seamless Clinical Workflows", v: "Highly scalable and automated pipelines" },
        ].map((s) => (
          <Box key={s.v} px="6" py="6" textAlign="center">
            <Text fontSize={{ base: "sm", md: "md" }} fontWeight="semibold" color="brand.fg">
              {s.k}
            </Text>
            <Text
              mt="1"
              fontFamily="mono"
              fontSize="xs"
              textTransform="uppercase"
              letterSpacing="wider"
              color="fg.muted"
            >
              {s.v}
            </Text>
          </Box>
        ))}
      </Reveal>
    </Box>
  );
}

export function About() {
  return (
    <Box as="section" id="about" scrollMarginTop="16" borderTopWidth="1px" borderColor="border">
      <Box position="relative" overflow="hidden" bgImage={gradients.soft}>
        <Container maxW="5xl" px="6" py={{ base: "20", md: "24" }} textAlign="center">
          <Heading
            as="h2"
            mt="5"
            fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
            fontWeight="bold"
            lineHeight="1.2"
            letterSpacing="tight"
            color="fg"
          >
            Bridging the gap between cutting-edge research and clinical reality.
          </Heading>
          <Text mx="auto" mt="6" maxW="2xl" fontSize="lg" color="fg.muted">
            Omixir Bioinformatics Pvt. Ltd. is an Indian genomics company developing NGS-based
            diagnostics, AI-powered analysis platforms, and computational tools for precision
            medicine.
          </Text>
        </Container>
      </Box>

      <Container maxW="6xl" px="6" py="20">
        <Reveal
          stagger
          display="grid"
          gap="6"
          gridTemplateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
        >
          {[
            {
              t: "Our Mission",
              d: "Make advanced genomic diagnostics more accurate, accessible, and clinically meaningful through the integration of cutting-edge sequencing technologies, bioinformatics, and artificial intelligence.",
            },
            {
              t: "Our Vision",
              d: "To build robust genomics analysis platforms enabling earlier diagnosis, better clinical decision-making, and personalized healthcare — making precision medicine accessible to every patient and clinician.",
            },
          ].map(({ t, d }) => (
            <Box key={t} borderRadius="2xl" bg="bg.panel" p="8" boxShadow={SHADOW}>
              <Heading as="h3" mt="4" fontSize="2xl" fontWeight="bold" color="fg">
                {t}
              </Heading>
              <Text mt="3" lineHeight="1.625" color="fg.muted">
                {d}
              </Text>
            </Box>
          ))}
        </Reveal>
      </Container>

      <Box bg="bg.subtle">
        <Container maxW="6xl" px="6" py="20">
          <Heading as="h3" {...sectionTitle}>
            What we specialize in
          </Heading>
          <Text mt="3" maxW="3xl" color="fg.muted">
            Comprehensive genomic analysis to detect a wide spectrum of genetic variants involved in
            a broad range of genetic disorders and diseases.
          </Text>
          <Reveal
            stagger
            as="ul"
            mt="10"
            display="grid"
            gap="4"
            listStyle="none"
            gridTemplateColumns={{ base: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }}
            gridAutoRows={{ lg: "9rem" }}
          >
            {SPECIALTIES.map(({ t, col, row, feature, bg }) => (
              <Flex
                as="li"
                key={t}
                className="group"
                position="relative"
                isolation="isolate"
                minH="36"
                align="center"
                justify="center"
                overflow="hidden"
                borderRadius="2xl"
                bg="bg.panel"
                p="6"
                textAlign="center"
                boxShadow={SHADOW}
                gridColumn={col}
                gridRow={row}
              >
                <Image
                  src={bg}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  decoding="async"
                  position="absolute"
                  inset="0"
                  zIndex="-1"
                  w="full"
                  h="full"
                  objectFit="fill"
                  pointerEvents="none"
                  opacity="0.3"
                  filter="saturate(0.4)"
                  transitionProperty="opacity, scale"
                  transitionDuration="slow"
                  transitionTimingFunction="ease-out"
                  _groupHover={{ opacity: 0.7, scale: "1.05" }}
                />
                <Text
                  fontWeight="medium"
                  lineHeight="1.375"
                  color="fg"
                  fontSize={feature ? { base: "lg", lg: "xl" } : "sm"}
                >
                  {t}
                </Text>
              </Flex>
            ))}
          </Reveal>
        </Container>
      </Box>
    </Box>
  );
}

function SolutionBlock({
  title,
  subtitle,
  body,
  bullets,
  to,
  cta,
  visual,
  reverse,
}: {
  title: string;
  subtitle: string;
  body: string;
  bullets: string[];
  to: string;
  cta: string;
  visual: ReactNode;
  reverse?: boolean;
}) {
  const isExternal = to.startsWith("http");
  const linkProps = {
    mt: "8",
    display: "inline-flex",
    alignItems: "center",
    gap: "2",
    minH: { base: "11", md: "0" },
    fontSize: "sm",
    fontWeight: "semibold",
    color: "brand.fg",
    transitionProperty: "color",
    transitionDuration: "moderate",
    className: "group",
    _hover: { color: "fg", textDecoration: "none" },
  } as const;
  const arrow = (
    <Icon
      boxSize="4"
      transitionProperty="translate"
      transitionDuration="moderate"
      _groupHover={{ translate: "4px 0" }}
    >
      <ArrowRight />
    </Icon>
  );
  return (
    <Reveal
      display="grid"
      gap="12"
      alignItems="center"
      gridTemplateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
      css={
        reverse ? { "@media (min-width: 48rem)": { "& > :first-child": { order: 2 } } } : undefined
      }
    >
      <Box>
        <Heading
          as="h3"
          mt="3"
          fontSize={{ base: "3xl", md: "4xl" }}
          fontWeight="bold"
          letterSpacing="tight"
          color="fg"
        >
          {title}
        </Heading>
        <Text mt="2" fontSize="lg" color="fg/80">
          {subtitle}
        </Text>
        <Text mt="4" lineHeight="1.625" color="fg.muted">
          {body}
        </Text>
        <Box as="ul" mt="6" display="grid" gap="2.5" listStyle="none">
          {bullets.map((b) => (
            <Flex as="li" key={b} align="flex-start" gap="2.5" fontSize="sm" color="fg">
              <Icon boxSize="4" mt="0.5" flexShrink={0} color="data.fg">
                <ShieldCheck strokeWidth={1.75} aria-hidden />
              </Icon>
              <span>{b}</span>
            </Flex>
          ))}
        </Box>
        {isExternal ? (
          <Box
            as="a"
            {...linkProps}
            {...{ href: to, target: "_blank", rel: "noopener noreferrer" }}
          >
            {cta} {arrow}
          </Box>
        ) : (
          <Box asChild {...linkProps}>
            <Link to={to}>
              {cta} {arrow}
            </Link>
          </Box>
        )}
      </Box>
      <Box>{visual}</Box>
    </Reveal>
  );
}

export function Solutions() {
  return (
    <Container as="section" maxW="7xl" px="6" py={{ base: "24", md: "28" }}>
      <Box mx="auto" maxW="2xl" textAlign="center">
        <Heading as="h2" {...sectionTitle}>
          Our Solutions
        </Heading>
        <Text mt="4" color="fg.muted">
          A clinical genomics platform and an AI copilot, engineered together for accuracy and
          speed.
        </Text>
      </Box>

      <Box mt="16" display="grid" gap="20">
        <SolutionBlock
          title="Assure"
          subtitle="Clarity in prenatal rare disease diagnostics."
          body="Assure is Omixir's flagship genomics analysis platform designed to enable comprehensive and accurate detection of disease-associated genetic variants from next-generation sequencing (NGS) data. Powered by Omixir's proprietary analysis pipeline, Assure integrates advanced bioinformatics for variant prioritization, phenotype-driven interpretation, and clinically curated evidence to transform complex genomic data into actionable clinical insights."
          bullets={[
            "Comprehensive detection of SNVs, indels, CNVs, structural variants, repeat expansions, and mitochondrial variants",
            "Integrated annotation using ClinVar, OMIM, HGMD, dbSNP, gnomAD, and other leading genomic databases",
            "Scalable cloud-based computational infrastructure for rapid analysis",
          ]}
          to="/products/assure"
          cta="Learn more"
          visual={<AssureVisual />}
        />
        <SolutionBlock
          reverse
          title="Geneie"
          subtitle="Your conversational genomics expert."
          body="Geneie simplifies genomic data interpretation for clinicians, researchers, and diagnostic labs — variant interpretation, literature retrieval, phenotype analysis, ACMG support, and report generation through conversational AI."
          bullets={[
            "Natural language variant interpretation",
            "Instant literature & ACMG guideline support",
            "Automated, population-aware genomic reports",
          ]}
          to="https://geneie.chat/"
          cta="See Geneie in action"
          visual={<GeneieVisual />}
        />
      </Box>
    </Container>
  );
}

export const CAPABILITY_ROW = {
  display: "grid",
  gridTemplateColumns: { base: "1fr", xl: "1.5rem 18rem 1fr" },
  columnGap: "6",
  rowGap: "2",
  alignItems: { xl: "baseline" },
  borderBottomWidth: "1px",
  borderColor: "border",
  py: "7",
} as const;

const TECH = [
  {
    i: Layers,
    t: "Sequencing Integration",
    d: "Short-read and long-read sequencing integration across platforms and chemistries.",
  },
  {
    i: Microscope,
    t: "Variant Calling & Validation",
    d: "Variant calling across SNVs, indels, CNVs, and structural variants.",
  },
  {
    i: GitBranch,
    t: "Structural Variant Analysis",
    d: "Dedicated SV callers combined with visualization and manual review workflows.",
  },
  {
    i: Cpu,
    t: "ML for Variant Prioritization",
    d: "Machine learning models rank variants by pathogenicity and phenotype relevance.",
  },
  {
    i: Database,
    t: "Clinical Annotation",
    d: "ClinVar, OMIM, HGMD, dbSNP, and other clinical databases integrated end-to-end.",
  },
  {
    i: Cloud,
    t: "Cloud-Based Compute",
    d: "High-performance and cloud-based genomic computing that scales with clinical demand.",
  },
];

const DATABASES = [
  "ClinVar",
  "OMIM",
  "HGMD",
  "dbSNP",
  "SIFT",
  "PolyPhen",
  "CADD",
  "SpliceAI",
  "GenomeIndia",
  "gnomAD",
  "HPO",
  "ACMG",
];

export function Technology() {
  return (
    <Box as="section" id="technology" scrollMarginTop="16">
      <Box position="relative" overflow="hidden" bgImage={gradients.soft}>
        <Container maxW="5xl" px="6" py={{ base: "20", md: "22" }} textAlign="center">
          <Heading
            as="h2"
            fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
            fontWeight="bold"
            lineHeight="1.2"
            letterSpacing="tight"
            color="fg"
          >
            Bioinformatics engineered for clinical scale.
          </Heading>
          <Text mx="auto" mt="6" maxW="3xl" fontSize="lg" color="fg.muted">
            Omixir builds scalable workflows on industry-standard tools and modern computational
            infrastructure — from short- and long-read integration to cloud-based genomic computing.
          </Text>
        </Container>
      </Box>

      <Container maxW="6xl" px="6" py="20">
        <Reveal stagger as="dl" borderTopWidth="1px" borderColor="border">
          {TECH.map(({ i: IconCmp, t, d }) => (
            <Box key={t} {...CAPABILITY_ROW}>
              <Icon boxSize="5" flexShrink={0} color="data.fg" ml="4" translate={{ xl: "0 2px" }}>
                <IconCmp strokeWidth={1.5} aria-hidden />
              </Icon>
              <Box as="dt" fontSize="md" fontWeight="semibold" color="fg">
                {t}
              </Box>
              <Box as="dd" ml="4" fontSize="sm" lineHeight="1.625" color="fg.muted">
                {d}
              </Box>
            </Box>
          ))}
        </Reveal>
      </Container>

      <Box bg="bg.subtle">
        <Container maxW="66rem" px="6" py="20">
          <Heading as="h3" {...sectionTitle}>
            Databases & Prediction Models
          </Heading>
          <Text mt="3" maxW="3xl" color="fg.muted">
            Clinical annotation, functional prediction, and population genomics — combined into a
            single interpretation surface.
          </Text>
          <Box as="ul" mt="10" display="flex" flexWrap="wrap" gap="3" listStyle="none">
            {DATABASES.map((n) => (
              <Box
                as="li"
                key={n}
                borderRadius="full"
                borderWidth="1px"
                borderColor="border"
                bg="bg.panel"
                px="4"
                py="2"
                fontSize="sm"
                fontWeight="medium"
                color="fg"
              >
                {n}
              </Box>
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  );
}

export function WhoWeServe() {
  return (
    <Box as="section" py="10">
      <Container maxW="66rem" px="6" py="20">
        <Heading as="h2" {...sectionTitle}>
          Who We Serve
        </Heading>
        <Text mt="3" color="fg.muted">
          Trusted across the clinical, research, and industry genomics ecosystem.
        </Text>
        <Box
          as="ul"
          mx="auto"
          mt="12"
          maxW="5xl"
          display="flex"
          flexWrap="wrap"
          alignItems="center"
          justifyContent="center"
          columnGap={{ base: "10", md: "14" }}
          rowGap="6"
          listStyle="none"
        >
          {[
            { i: Building2, l: "Hospitals" },
            { i: HeartPulse, l: "Genetic Counselors" },
            { i: FlaskConical, l: "Clinical Labs" },
            { i: Baby, l: "IVF Clinics" },
            { i: GraduationCap, l: "Academic Institutions" },
            { i: Pill, l: "Pharma" },
          ].map(({ i: IconCmp, l }) => (
            <Flex as="li" key={l} align="center" gap="2.5">
              <Icon boxSize="5" flexShrink={0} color="data.fg">
                <IconCmp strokeWidth={1.5} aria-hidden />
              </Icon>
              <Text fontSize="sm" fontWeight="medium" color="fg">
                {l}
              </Text>
            </Flex>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
