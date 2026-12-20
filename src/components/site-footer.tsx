import { Box, Flex, Grid, Heading, Icon, Image, Link as ChakraLink, Text } from "@chakra-ui/react";
import { Link } from "@tanstack/react-router";
import { Linkedin } from "lucide-react";
import type { ReactNode } from "react";

import { FlickeringGrid } from "@/components/flickering-grid";
import { hashScroll } from "@/lib/scroll";

const GRID_MASK = "radial-gradient(ellipse 80% 90% at 50% 0%, #000 15%, transparent 90%)";

const linkStyle = {
  display: "inline-flex",
  alignItems: "center",
  minH: { base: "11", md: "0" },
  borderRadius: "sm",
  transitionProperty: "color",
  transitionDuration: "fast",
  _hover: { color: "brand.fg", textDecoration: "none" },
} as const;

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box>
      <Heading as="h4" fontSize="sm" fontWeight="semibold" color="fg">
        {title}
      </Heading>
      <Box as="ul" mt="4" display="grid" gap={{ base: "0", md: "2" }} fontSize="sm">
        {children}
      </Box>
    </Box>
  );
}

export function SiteFooter() {
  return (
    <Box
      as="footer"
      position="relative"
      isolation="isolate"
      overflow="hidden"
      borderTopWidth="1px"
      borderColor="border"
      bg="bg.subtle"
      color="fg.muted"
    >
      <Box
        aria-hidden
        position="absolute"
        inset="0"
        zIndex="-1"
        pointerEvents="none"
        style={{ maskImage: GRID_MASK, WebkitMaskImage: GRID_MASK }}
      >
        <FlickeringGrid
          aria-hidden
          squareSize={2}
          gridGap={10}
          flickerChance={0.22}
          color="#3aced6"
          maxOpacity={0.18}
        />
      </Box>
      <Grid
        position="relative"
        maxW="7xl"
        mx="auto"
        px="6"
        py="14"
        gap="10"
        templateColumns={{ base: "1fr", md: "repeat(4, 1fr)" }}
      >
        <Box gridColumn={{ md: "span 2" }}>
          <Image
            src="/image.svg"
            alt="Omixir Bioinformatics"
            h="14"
            w="auto"
            htmlWidth={164}
            htmlHeight={56}
          />
          <Text mt="4" maxW="md" fontSize="sm">
            Defining the Future of Genomic Diagnostics
          </Text>
          <Box mt="6" fontSize="sm" color="fg">
            <Text>support@omixir.com</Text>
            <Text>+91 99006 38928</Text>
          </Box>
          <ChakraLink
            href="https://www.linkedin.com/company/omixir/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Omixir on LinkedIn"
            mt="4"
            display="inline-flex"
            alignItems="center"
            justifyContent="center"
            boxSize={{ base: "11", md: "9" }}
            borderRadius="full"
            borderWidth="1px"
            borderColor="border"
            bg="bg.panel"
            color="fg"
            transitionProperty="color, border-color"
            transitionDuration="fast"
            _hover={{ borderColor: "brand.fg", color: "brand.fg", textDecoration: "none" }}
          >
            <Icon boxSize="4">
              <Linkedin strokeWidth={1.75} />
            </Icon>
          </ChakraLink>
        </Box>

        <FooterColumn title="Products">
          <li>
            <ChakraLink asChild {...linkStyle}>
              <Link to="/products/assure">Assure</Link>
            </ChakraLink>
          </li>
          <li>
            <ChakraLink
              href="https://geneie.chat/"
              target="_blank"
              rel="noopener noreferrer"
              {...linkStyle}
            >
              Geneie
            </ChakraLink>
          </li>
        </FooterColumn>

        <FooterColumn title="Company">
          <li>
            <ChakraLink asChild {...linkStyle}>
              <Link to="/" hash="about" hashScrollIntoView={hashScroll()}>
                About
              </Link>
            </ChakraLink>
          </li>
          <li>
            <ChakraLink asChild {...linkStyle}>
              <Link to="/" hash="contact" hashScrollIntoView={hashScroll()}>
                Contact
              </Link>
            </ChakraLink>
          </li>
          {["Privacy Policy", "Terms of Service", "HIPAA / Data Compliance"].map((t) => (
            <li key={t}>
              <ChakraLink href="#" {...linkStyle}>
                {t}
              </ChakraLink>
            </li>
          ))}
        </FooterColumn>
      </Grid>
      <Box position="relative" borderTopWidth="1px" borderColor="border">
        <Flex maxW="7xl" mx="auto" px="6" py="5" fontSize="xs" color="fg.muted">
          Copyright © 2026 Omixir Bioinformatics Pvt. Ltd. All rights reserved.
        </Flex>
      </Box>
    </Box>
  );
}
