import { ChakraProvider } from "@chakra-ui/react";
import type { ReactNode } from "react";

import { system } from "@/theme";
import { Motion } from "@/theme/motion";

export function Provider({ children }: { children: ReactNode }) {
  return (
    <ChakraProvider value={system}>
      <Motion />
      {children}
    </ChakraProvider>
  );
}
