import { createFileRoute } from "@tanstack/react-router";

import { Contact } from "@/components/home/contact";
import { Hero } from "@/components/home/hero";
import { About, Solutions, Stats, Technology, WhoWeServe } from "@/components/home/sections";
import { Team } from "@/components/team";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Omixir Bioinformatics — The Precision Genomics Platform for Clinical Diagnostics" },
      {
        name: "description",
        content:
          "Transforming complex sequencing data into actionable clinical insights with cutting-edge bioinformatics and AI, tuned for the Indian population.",
      },
      {
        property: "og:title",
        content: "Omixir Bioinformatics — The Precision Genomics Platform for Clinical Diagnostics",
      },
      {
        property: "og:description",
        content:
          "Transforming complex sequencing data into actionable clinical insights with cutting-edge bioinformatics and AI, tuned for the Indian population.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Solutions />
      <Technology />
      <WhoWeServe />
      <Team />
      <Contact />
    </>
  );
}
