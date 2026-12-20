import { Reveal } from "@/components/reveal";

const PEOPLE = [
  {
    name: "Praveen Roy",
    role: "CEO",
    img: "/team/praveen-roy.webp",
    width: 388,
    height: 560,
    credentials: ["BSMS, IISER-TVM", "M.Tech, Pondicherry University", "4+ years of AI/ML"],
    focus: "AI/ML development, product management, commercialization, finance and IP",
  },
  {
    name: "Ganesh Muthu",
    role: "COO",
    img: "/team/ganesh-muthu.webp",
    width: 422,
    height: 480,
    credentials: ["M.Sc, IBAB", "PhD at inStem-NCBS"],
    focus: "Clinical research, experiment design and validation",
  },
  {
    name: "Deepak Jena",
    role: "CSO",
    img: "/team/deepak-jena.webp",
    width: 440,
    height: 442,
    credentials: [
      "M.Sc, Pondicherry University",
      "Research Associate at CSIR-CCMB",
      "PhD at CSIR-ILS",
    ],
    focus: "Bioinformatics pipeline development and genomic data analysis",
  },
  {
    name: "Vishwanath K",
    role: "CTO",
    img: "/team/vishwanath-k.webp",
    width: 373,
    height: 512,
    credentials: ["M.Sc, IBAB", "7+ years in the bioinformatics industry"],
    focus: "Pipeline automation, AI integration and product engineering",
  },
];

export function Team() {
  return (
    <section id="team" className="scroll-mt-16 border-t border-border bg-surface-band">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="max-w-4xl text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          The team spans genetics, bioinformatics and AI/ML
        </h2>
        <Reveal
          stagger
          as="ul"
          className="team mt-10 grid grid-cols-2 items-start gap-x-4 gap-y-8 md:gap-6 lg:grid-cols-4"
        >
          {PEOPLE.map((p) => (
            <li key={p.name} className="person relative">
              <figure className="relative isolate m-0 overflow-hidden rounded-xl bg-card">
                <img
                  src={p.img}
                  alt={`Portrait of ${p.name}`}
                  width={p.width}
                  height={p.height}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[4/5] w-full object-cover object-top"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 via-background/70 to-transparent px-4 pb-3.5 pt-10">
                  <h3 className="text-base font-semibold text-foreground md:text-lg">{p.name}</h3>
                  <div className="mt-1 text-sm font-medium text-secondary">{p.role}</div>
                </figcaption>
              </figure>
              <ul className="mt-3 grid gap-1 text-[13.5px] text-muted-foreground">
                {p.credentials.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className="person-focus mt-3 text-sm leading-relaxed text-foreground/80">
                {p.focus}
              </p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
