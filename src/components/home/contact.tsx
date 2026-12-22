import {
  Box,
  Container,
  Field,
  Flex,
  Grid,
  Heading,
  Icon,
  Input,
  Link as ChakraLink,
  NativeSelect,
  Text,
  Textarea,
} from "@chakra-ui/react";
import { CheckCircle2, Mail, Phone, Send } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

import { CtaButton } from "@/components/cta-button";
import { Reveal } from "@/components/reveal";
import { gradients } from "@/theme";

const fieldStyle = {
  mt: "1.5",
  bg: "bg.muted",
  borderColor: "border.emphasized",
  color: "fg",
  fontSize: { base: "md", md: "sm" },
  h: { base: "11", md: "10" },
  _hover: { borderColor: "border.emphasized" },
} as const;

function ContactItem({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <Flex align="center" gap="2">
      <Flex
        boxSize="10"
        flexShrink={0}
        align="center"
        justify="center"
        borderRadius="md"
        bg="bg.muted"
        color="data.fg"
      >
        <Icon boxSize="5">{icon}</Icon>
      </Flex>
      <Box srOnly>{label}</Box>
      <Box fontSize="sm" fontWeight="medium" color="fg">
        {children}
      </Box>
    </Flex>
  );
}

function ContactLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <ChakraLink
      href={href}
      display="inline-flex"
      alignItems="center"
      minH={{ base: "11", md: "0" }}
      borderRadius="sm"
      transitionProperty="color"
      transitionDuration="fast"
      _hover={{ color: "brand.fg", textDecoration: "none" }}
    >
      {children}
    </ChakraLink>
  );
}

function TextField({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <Field.Root required={required}>
      <Field.Label fontSize="sm" fontWeight="medium" color="fg">
        {label}
        <Field.RequiredIndicator color="error" />
      </Field.Label>
      <Input id={`contact-${name}`} name={name} type={type} {...fieldStyle} />
    </Field.Root>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);
  const [lockedHeight, setLockedHeight] = useState<number>();
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <Reveal display="grid" gap="10" gridTemplateColumns={{ base: "1fr", md: "repeat(5, 1fr)" }}>
      <Box gridColumn={{ md: "span 2" }}>
        <Heading as="h3" fontSize="xl" fontWeight="semibold" color="fg">
          Contact information
        </Heading>
        <Text mt="2" fontSize="sm" color="fg.muted">
          Reach us directly through any of the following channels.
        </Text>
        <Box mt="8" display="grid" gap="5">
          <ContactItem icon={<Mail />} label="Email">
            <ContactLink href="mailto:support@omixir.com">support@omixir.com</ContactLink>
          </ContactItem>
          <ContactItem icon={<Phone />} label="Phone">
            <ContactLink href="tel:+919900638928">+91 99006 38928</ContactLink>
          </ContactItem>
        </Box>
      </Box>

      <Box gridColumn={{ md: "span 3" }}>
        <Box
          as="form"
          ref={formRef}
          colorPalette="brand"
          onSubmit={(e: React.FormEvent) => {
            e.preventDefault();
            setLockedHeight(formRef.current?.offsetHeight);
            setSent(true);
          }}
          style={lockedHeight ? { minHeight: lockedHeight } : undefined}
          display="flex"
          flexDirection="column"
          justifyContent="center"
          borderRadius="2xl"
          borderWidth="1px"
          borderColor="border"
          bg="bg.panel"
          p={{ base: "6", md: "8" }}
          boxShadow="0 10px 15px -3px rgb(0 0 0 / 0.2)"
        >
          {sent ? (
            <Flex
              direction="column"
              align="center"
              justify="center"
              py="12"
              textAlign="center"
              animation="swap-in 220ms cubic-bezier(0.23, 1, 0.32, 1) both"
            >
              <Icon boxSize="12" color="data.fg">
                <CheckCircle2 strokeWidth={1.5} />
              </Icon>
              <Heading as="h4" mt="4" fontSize="xl" fontWeight="semibold" color="fg">
                Message sent
              </Heading>
              <Text mt="2" fontSize="sm" color="fg.muted">
                Thanks for reaching out. Our team will get back to you shortly.
              </Text>
            </Flex>
          ) : (
            <Box display="grid" gap="4">
              <Grid gap="4" templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}>
                <TextField label="Name" name="name" required />
                <TextField label="Organization" name="org" />
              </Grid>
              <TextField label="Email" name="email" type="email" required />
              <Field.Root>
                <Field.Label fontSize="sm" fontWeight="medium" color="fg">
                  Subject
                </Field.Label>
                <NativeSelect.Root>
                  <NativeSelect.Field id="contact-subject" name="subject" {...fieldStyle}>
                    <option>Assure Inquiry</option>
                    <option>Geneie Demo</option>
                    <option>Partnership</option>
                    <option>General</option>
                  </NativeSelect.Field>
                  <NativeSelect.Indicator />
                </NativeSelect.Root>
              </Field.Root>
              <Field.Root required>
                <Field.Label fontSize="sm" fontWeight="medium" color="fg">
                  Message
                  <Field.RequiredIndicator color="error" />
                </Field.Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  {...fieldStyle}
                  h="auto"
                  py="2.5"
                />
              </Field.Root>
              <CtaButton type="submit" w="full" icon={<Send />}>
                Send message
              </CtaButton>
            </Box>
          )}
        </Box>
      </Box>
    </Reveal>
  );
}

export function Contact() {
  return (
    <Box as="section" id="contact" scrollMarginTop="16">
      <Box bgImage={gradients.soft}>
        <Container maxW="5xl" px="6" py={{ base: "16", md: "20" }} textAlign="center">
          <Heading
            as="h2"
            fontSize={{ base: "3xl", md: "4xl" }}
            fontWeight="bold"
            letterSpacing="tight"
            color="fg"
          >
            Get in touch
          </Heading>
          <Text mx="auto" mt="4" maxW="2xl" fontSize="lg" color="fg.muted">
            We'd love to hear from you, whether you're exploring Assure, evaluating Geneie, or
            looking to partner.
          </Text>
        </Container>
      </Box>
      <Container maxW="6xl" px="6" py="20">
        <ContactForm />
      </Container>
    </Box>
  );
}
