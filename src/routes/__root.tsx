import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { Box, Button, Flex, Heading, Link as ChakraLink, Text } from "@chakra-ui/react";
import { useEffect, type ReactNode } from "react";

import { initAnalytics, capturePageview } from "../lib/analytics";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { Provider } from "../components/provider";
import { CtaButton } from "../components/cta-button";

function NotFoundComponent() {
  return (
    <Flex minH="100vh" align="center" justify="center" bg="bg" px="4">
      <Box maxW="md" textAlign="center">
        <Heading as="h1" fontSize="7xl" fontWeight="bold" color="fg">
          404
        </Heading>
        <Heading as="h2" mt="4" fontSize="xl" fontWeight="semibold" color="fg">
          Page not found
        </Heading>
        <Text mt="2" fontSize="sm" color="fg.muted">
          The page you're looking for doesn't exist or has been moved.
        </Text>
        <Box mt="6">
          <CtaButton size="md" asChild>
            <Link to="/">Go home</Link>
          </CtaButton>
        </Box>
      </Box>
    </Flex>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <Flex minH="100vh" align="center" justify="center" bg="bg" px="4">
      <Box maxW="md" textAlign="center">
        <Heading as="h1" fontSize="xl" fontWeight="semibold" letterSpacing="tight" color="fg">
          This page didn't load
        </Heading>
        <Text mt="2" fontSize="sm" color="fg.muted">
          Something went wrong on our end. You can try refreshing or head back home.
        </Text>
        <Flex mt="6" wrap="wrap" justify="center" gap="2">
          <CtaButton
            size="md"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            Try again
          </CtaButton>
          <Button asChild variant="outline" colorPalette="brand">
            <a href="/">Go home</a>
          </Button>
        </Flex>
      </Box>
    </Flex>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Omixir Bioinformatics — AI-Powered Precision Genomics" },
      {
        name: "description",
        content:
          "Transforming complex sequencing data into actionable clinical insights with cutting-edge bioinformatics and AI, tuned for the Indian population.",
      },
      { name: "author", content: "Omixir Bioinformatics Pvt. Ltd." },
      { property: "og:title", content: "Omixir Bioinformatics — AI-Powered Precision Genomics" },
      {
        property: "og:description",
        content:
          "Transforming complex sequencing data into actionable clinical insights with cutting-edge bioinformatics and AI, tuned for the Indian population.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Omixir Bioinformatics — AI-Powered Precision Genomics" },
      {
        name: "twitter:description",
        content:
          "Transforming complex sequencing data into actionable clinical insights with cutting-edge bioinformatics and AI, tuned for the Indian population.",
      },
      {
        property: "og:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/e1a9d0e1-f8c7-404b-b165-816be3557cd1/id-preview-52fe99a7--1a0a144b-be07-486e-a04b-944af0686921.lovable.app-1784737770601.png",
      },
      {
        name: "twitter:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/e1a9d0e1-f8c7-404b-b165-816be3557cd1/id-preview-52fe99a7--1a0a144b-be07-486e-a04b-944af0686921.lovable.app-1784737770601.png",
      },
    ],
    links: [
      { rel: "icon", href: "/favicon.svg", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

// Organization data for search engines. Geneie is an Omixir product with its own site, and
// geneie.chat declares Omixir as its parentOrganization; this is the other half of that link.
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://omixir.com/#organization",
  name: "Omixir Bioinformatics",
  alternateName: "Omixir",
  legalName: "Omixir Bioinformatics Pvt. Ltd.",
  url: "https://omixir.com/",
  logo: "https://omixir.com/favicon1.png",
  description:
    "Transforming complex sequencing data into actionable clinical insights with cutting-edge bioinformatics and AI, tuned for the Indian population.",
  email: "support@omixir.com",
  telephone: "+91 99006 38928",
  foundingDate: "2023",
  address: { "@type": "PostalAddress", addressLocality: "Bangalore", addressCountry: "IN" },
  sameAs: ["https://www.linkedin.com/company/omixir/"],
  subOrganization: {
    "@type": "Organization",
    "@id": "https://geneie.chat/#organization",
    name: "Geneie",
    url: "https://geneie.chat/",
  },
};

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body>
        <Provider>{children}</Provider>
        <Scripts />
      </body>
    </html>
  );
}

/**
 * Initialises PostHog once on the client and records a pageview for every resolved
 * route. Client-side navigation does not reload the document, so without this only
 * the very first page of a session would ever be counted.
 */
function useAnalytics() {
  const href = useRouterState({ select: (state) => state.location.href });

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    capturePageview(href);
  }, [href]);
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  useAnalytics();

  return (
    <QueryClientProvider client={queryClient}>
      <Flex minH="100vh" direction="column">
        <ChakraLink
          href="#main"
          srOnly
          css={{
            "&:focus": {
              position: "fixed",
              left: "1rem",
              top: "1rem",
              zIndex: 100,
              width: "auto",
              height: "auto",
              clip: "auto",
              margin: 0,
              padding: "0.5rem 1rem",
              borderRadius: "var(--chakra-radii-md)",
              background: "var(--chakra-colors-brand-solid)",
              color: "var(--chakra-colors-brand-contrast)",
              fontSize: "0.875rem",
              fontWeight: 500,
            },
          }}
        >
          Skip to content
        </ChakraLink>
        <SiteHeader />
        <Box as="main" id="main" tabIndex={-1} flex="1" outline="none">
          <Outlet />
        </Box>
        <SiteFooter />
      </Flex>
    </QueryClientProvider>
  );
}
