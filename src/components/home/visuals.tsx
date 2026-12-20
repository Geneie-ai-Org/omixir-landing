import { Box, Flex, Grid, Icon, Image, Text } from "@chakra-ui/react";
import { Dna } from "lucide-react";

function classificationColor(c: string) {
  if (c === "Pathogenic") return "signal.pathogenic";
  if (c.startsWith("Likely")) return "signal.likely";
  return "fg.muted";
}

const panel = {
  overflow: "hidden",
  borderRadius: "2xl",
  borderWidth: "1px",
  borderColor: "border",
  bg: "bg.panel",
  boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.3)",
} as const;

export function AssureVisual() {
  return (
    <Box {...panel} p="6">
      <Flex align="center" justify="space-between" pb="3">
        <Flex align="center" gap="2">
          <Icon boxSize="4" color="data.fg">
            <Dna strokeWidth={1.75} />
          </Icon>
          <Text fontSize="sm" fontWeight="semibold" color="fg">
            Assure | Variant Report
          </Text>
        </Flex>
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
      <Box mt="4" display="grid" gap="2">
        {[
          { g: "BRCA1", v: "c.5266dupC", c: "Pathogenic", t: "SNV" },
          { g: "DMD", v: "Exon 45–52 del", c: "Pathogenic", t: "CNV" },
          { g: "FMR1", v: "CGG (200+)", c: "Pathogenic", t: "Repeat" },
          { g: "MT-TL1", v: "m.3243A>G", c: "Likely Path.", t: "Mito" },
        ].map((r) => (
          <Grid
            key={r.g}
            templateColumns="repeat(12, 1fr)"
            alignItems="center"
            gap="2"
            borderRadius="md"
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
      <Grid mt="4" templateColumns="repeat(3, 1fr)" gap="2">
        {[
          ["1,284", "Variants"],
          ["42", "Prioritized"],
          ["6", "Reported"],
        ].map(([n, l]) => (
          <Box key={l} borderRadius="md" bg="bg.muted" p="2.5" textAlign="center">
            <Text fontFamily="mono" fontSize="sm" fontWeight="bold" color="data.fg">
              {n}
            </Text>
            <Text mt="0.5" fontSize="10px" color="fg.muted">
              {l}
            </Text>
          </Box>
        ))}
      </Grid>
    </Box>
  );
}

export function GeneieVisual() {
  return (
    <Box {...panel}>
      <Flex align="center" gap="2" px="4" py="3">
        <Image src="/geneie-dark.svg" alt="" h="8" w="auto" ml="2" />
        <Text ml="auto" fontSize="xs" color="fg.muted">
          geneie.chat
        </Text>
      </Flex>
      <Box p="4" display="grid" gap="3">
        <Box
          ml="auto"
          maxW="85%"
          borderRadius="2xl"
          borderBottomRightRadius="sm"
          bg="brand.solid"
          color="brand.contrast"
          px="3"
          py="2"
          fontSize="sm"
        >
          Prioritize pathogenic variants for HP:0001250 (seizures) in this VCF.
        </Box>
        <Box
          maxW="92%"
          borderRadius="2xl"
          borderBottomLeftRadius="sm"
          borderWidth="1px"
          borderColor="border"
          bg="bg.muted"
          px="3"
          py="2"
          fontSize="sm"
          color="fg"
        >
          Found 3 phenotype-matched variants. Ranked by ACMG evidence + population frequency.
          <Box mt="3" display="grid" gap="1.5" fontSize="xs">
            {[
              ["SCN1A", "c.2792C>T", "Pathogenic"],
              ["KCNQ2", "c.740C>T", "Likely Path."],
              ["STXBP1", "c.875G>A", "VUS"],
            ].map(([g, v, c]) => (
              <Flex
                key={g}
                align="center"
                justify="space-between"
                gap="2"
                borderRadius="sm"
                borderWidth="1px"
                borderColor="border/70"
                bg="bg"
                px="2"
                py="1.5"
              >
                <Text fontFamily="mono" fontWeight="semibold" color="fg">
                  {g}
                </Text>
                <Text fontFamily="mono" color="fg.muted">
                  {v}
                </Text>
                <Text fontWeight="medium" color={classificationColor(c)}>
                  {c}
                </Text>
              </Flex>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
