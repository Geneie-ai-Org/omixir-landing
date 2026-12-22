import { Button, Icon, type ButtonProps } from "@chakra-ui/react";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { gradients } from "@/theme";

type Props = Omit<ButtonProps, "children"> & {
  children: ReactNode;
  icon?: ReactNode;
  tone?: "brand" | "outline";
};

export function CtaButton({ children, icon, tone = "brand", ...rest }: Props) {
  if (tone === "outline") {
    return (
      <Button
        variant="outline"
        size="lg"
        fontWeight="semibold"
        fontSize="sm"
        bg="bg.panel"
        borderColor="border.emphasized"
        color="fg"
        _hover={{ borderColor: "brand.fg", color: "brand.fg", bg: "bg.panel" }}
        {...rest}
      >
        {children}
        {icon && <Icon boxSize="4">{icon}</Icon>}
      </Button>
    );
  }
  return (
    <Button
      size="lg"
      fontWeight="semibold"
      fontSize="sm"
      color="brand.contrast"
      bgImage={gradients.brand}
      bgColor="brand.solid"
      boxShadow="0 10px 15px -3px color-mix(in oklab, var(--chakra-colors-brand-fg) 20%, transparent)"
      position="relative"
      _hover={{ bgImage: gradients.brand }}
      css={{
        "&::after": {
          content: '""',
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          pointerEvents: "none",
          opacity: 0,
          boxShadow:
            "0 20px 25px -5px color-mix(in oklab, var(--chakra-colors-brand-fg) 30%, transparent), 0 8px 10px -6px color-mix(in oklab, var(--chakra-colors-brand-fg) 30%, transparent)",
          transition: "opacity 160ms cubic-bezier(0.23, 1, 0.32, 1)",
        },
        "@media (hover: hover) and (pointer: fine)": {
          "&:hover::after": { opacity: 1 },
        },
        "& .cta-icon": { transition: "translate 200ms cubic-bezier(0.23, 1, 0.32, 1)" },
        "&:hover .cta-icon": { translate: "2px 0" },
      }}
      {...rest}
    >
      {children}
      {icon && (
        <Icon boxSize="4" className="cta-icon">
          {icon}
        </Icon>
      )}
    </Button>
  );
}

export function CtaArrow() {
  return (
    <Icon boxSize="4" className="cta-icon">
      <ArrowRight />
    </Icon>
  );
}
