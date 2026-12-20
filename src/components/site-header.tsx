import {
  Box,
  Drawer,
  Flex,
  Icon,
  IconButton,
  Image,
  Link as ChakraLink,
  Menu,
  Portal,
  Stack,
  Text,
} from "@chakra-ui/react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu as MenuIcon, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { CtaButton } from "@/components/cta-button";
import { hashScroll } from "@/lib/scroll";

const navLinkStyle = {
  fontSize: "sm",
  fontWeight: "medium",
  color: "fg/80",
  borderRadius: "sm",
  transitionProperty: "color",
  transitionDuration: "fast",
  _hover: { color: "brand.fg", textDecoration: "none" },
} as const;

function NavLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <ChakraLink
      asChild
      {...navLinkStyle}
      css={{ "&[data-status=active]": { color: "var(--chakra-colors-brand-fg)" } }}
    >
      <Link to={to} activeOptions={{ exact: to === "/" }}>
        {children}
      </Link>
    </ChakraLink>
  );
}

function SectionLink({ hash, children }: { hash: string; children: ReactNode }) {
  return (
    <ChakraLink asChild {...navLinkStyle}>
      <Link to="/" hash={hash} hashScrollIntoView={hashScroll()}>
        {children}
      </Link>
    </ChakraLink>
  );
}

const mobileLinkStyle = {
  display: "block",
  px: "3",
  py: "3",
  borderRadius: "md",
  fontSize: "sm",
  fontWeight: "medium",
  color: "fg",
  transitionProperty: "background-color",
  transitionDuration: "fast",
  _hover: { bg: "bg.muted", textDecoration: "none" },
} as const;

export function SiteHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const openMenu = () => {
    window.clearTimeout(closeTimer.current);
    setMenuOpen(true);
  };
  const closeMenuSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMenuOpen(false), 120);
  };

  const closeDrawer = () => setDrawerOpen(false);

  const logo = (
    <Link to="/" aria-label="Omixir Bioinformatics home">
      <Image
        src="/image.svg"
        alt="Omixir Bioinformatics"
        h="14"
        w="auto"
        htmlWidth={164}
        htmlHeight={56}
      />
    </Link>
  );

  return (
    <Box
      as="header"
      position="sticky"
      top="0"
      zIndex="sticky"
      bg="bg/85"
      backdropFilter="blur(12px)"
    >
      <Flex h="16" maxW="7xl" mx="auto" px="6" align="center" justify="space-between">
        {logo}

        <Flex as="nav" display={{ base: "none", md: "flex" }} align="center" gap="8">
          <NavLink to="/">Home</NavLink>
          <SectionLink hash="about">About</SectionLink>

          <Menu.Root
            open={menuOpen}
            onOpenChange={(e) => setMenuOpen(e.open)}
            positioning={{ placement: "bottom", gutter: 12 }}
            lazyMount
            unmountOnExit
          >
            <Menu.Trigger asChild>
              <ChakraLink
                as="button"
                {...navLinkStyle}
                display="inline-flex"
                alignItems="center"
                gap="1"
                cursor="pointer"
                onPointerEnter={openMenu}
                onPointerLeave={closeMenuSoon}
              >
                Products
                <Icon
                  boxSize="3.5"
                  transitionProperty="rotate"
                  transitionDuration="moderate"
                  rotate={menuOpen ? "180deg" : "0deg"}
                >
                  <ChevronDown />
                </Icon>
              </ChakraLink>
            </Menu.Trigger>
            <Portal>
              <Menu.Positioner>
                <Menu.Content
                  w="56"
                  p="0"
                  overflow="hidden"
                  bg="bg.emphasized"
                  borderWidth="1px"
                  borderColor="border"
                  borderRadius="xl"
                  boxShadow="0 20px 25px -5px rgb(0 0 0 / 0.4)"
                  onPointerEnter={openMenu}
                  onPointerLeave={closeMenuSoon}
                >
                  <Menu.Item value="assure" asChild px="4" py="3" borderRadius="0" display="block">
                    <Link to="/products/assure">
                      <Text fontSize="sm" fontWeight="semibold" color="fg">
                        Assure
                      </Text>
                      <Text fontSize="xs" color="fg.muted">
                        Prenatal & rare disease
                      </Text>
                    </Link>
                  </Menu.Item>
                  <Menu.Item
                    value="geneie"
                    asChild
                    px="4"
                    py="3"
                    borderRadius="0"
                    display="block"
                    borderTopWidth="1px"
                    borderColor="border"
                  >
                    <a href="https://geneie.chat/" target="_blank" rel="noopener noreferrer">
                      <Text fontSize="sm" fontWeight="semibold" color="fg">
                        Geneie
                      </Text>
                      <Text fontSize="xs" color="fg.muted">
                        AI genomics assistant
                      </Text>
                    </a>
                  </Menu.Item>
                </Menu.Content>
              </Menu.Positioner>
            </Portal>
          </Menu.Root>

          <SectionLink hash="technology">Technology</SectionLink>
          <SectionLink hash="contact">Contact</SectionLink>
        </Flex>

        <Box display={{ base: "none", md: "block" }}>
          <CtaButton size="md" asChild>
            <Link to="/" hash="contact" hashScrollIntoView={hashScroll()}>
              Request a Demo
            </Link>
          </CtaButton>
        </Box>

        <Drawer.Root
          open={drawerOpen}
          onOpenChange={(e) => setDrawerOpen(e.open)}
          placement="top"
          size="full"
          initialFocusEl={() => closeRef.current}
        >
          <Drawer.Trigger asChild>
            <IconButton
              aria-label="Toggle menu"
              variant="ghost"
              display={{ base: "inline-flex", md: "none" }}
              mr="-2"
              boxSize="11"
              color="fg"
              _hover={{ bg: "bg.muted" }}
            >
              <MenuIcon />
            </IconButton>
          </Drawer.Trigger>
          <Portal>
            <Drawer.Backdrop />
            <Drawer.Positioner>
              <Drawer.Content
                bg="bg"
                h="auto"
                maxH="100dvh"
                borderBottomWidth="1px"
                borderColor="border"
              >
                <Flex
                  h="16"
                  maxW="7xl"
                  w="full"
                  mx="auto"
                  px="6"
                  align="center"
                  justify="space-between"
                >
                  {logo}
                  <Drawer.CloseTrigger asChild position="static">
                    <IconButton
                      ref={closeRef}
                      aria-label="Close menu"
                      variant="ghost"
                      mr="-2"
                      boxSize="11"
                      color="fg"
                      _hover={{ bg: "bg.muted" }}
                    >
                      <X />
                    </IconButton>
                  </Drawer.CloseTrigger>
                </Flex>
                <Drawer.Body px="6" pb="6" pt="2">
                  <Stack gap="1">
                    <ChakraLink asChild {...mobileLinkStyle}>
                      <Link to="/" onClick={closeDrawer}>
                        Home
                      </Link>
                    </ChakraLink>
                    {["about", "technology", "contact"].map((hash) => (
                      <ChakraLink asChild key={hash} {...mobileLinkStyle}>
                        <Link
                          to="/"
                          hash={hash}
                          hashScrollIntoView={hashScroll()}
                          onClick={closeDrawer}
                        >
                          {hash[0].toUpperCase() + hash.slice(1)}
                        </Link>
                      </ChakraLink>
                    ))}
                    <ChakraLink asChild {...mobileLinkStyle}>
                      <Link to="/products/assure" onClick={closeDrawer}>
                        Assure
                      </Link>
                    </ChakraLink>
                    <ChakraLink asChild {...mobileLinkStyle}>
                      <a
                        href="https://geneie.chat/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeDrawer}
                      >
                        Geneie
                      </a>
                    </ChakraLink>
                    <CtaButton size="lg" mt="3" w="full" asChild>
                      <Link
                        to="/"
                        hash="contact"
                        hashScrollIntoView={hashScroll()}
                        onClick={closeDrawer}
                      >
                        Request a Demo
                      </Link>
                    </CtaButton>
                  </Stack>
                </Drawer.Body>
              </Drawer.Content>
            </Drawer.Positioner>
          </Portal>
        </Drawer.Root>
      </Flex>
    </Box>
  );
}
