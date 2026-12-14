import Image from "next/image";
import Reveal from "@/components/useful/Reveal";

const PROJECTS = [
  {
    number: "01",
    category: "Communication créative",
    name: "Cactuvia",
    logo: "/realisations/cactuvia-logo.png",
    paragraphs: [
      "Une marque familiale de soins corporels naturels à base de gel de cactus, au sein de laquelle j’explore quotidiennement les différentes facettes de la communication créative.",
      "Depuis son dernier rebranding, je participe activement à la construction de son univers, à travers la création de contenu, la direction artistique, les campagnes marketing, les shootings et la production audiovisuelle.",
    ],
  },
  {
    number: "02",
    category: "Identité visuelle",
    name: "Asghar",
    logo: null,
    paragraphs: [
      "Un savoir-faire artisanal qui avait besoin d’un univers visuel à son image.",
      "L’objectif était de construire une identité cohérente, reconnaissable et fidèle à l’activité de l’artisan, à travers un logo, une carte de visite et différents supports de communication.",
    ],
  },
];

export default function Realisations() {
  return (
    <section
      id="realisations"
      className="bg-paper-deep px-6 py-24 md:px-16 md:py-32"
      aria-labelledby="realisations-title"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal y={24}>
          <h2
            id="realisations-title"
            className="font-display text-5xl leading-[0.95] text-forest italic md:text-7xl"
          >
            Mes réalisations
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project) => (
            <Reveal key={project.name} y={24}>
              <article className="flex h-full flex-col rounded-4xl border border-forest/10 bg-paper p-8 shadow-[0_20px_50px_rgba(14,26,18,0.08)] md:p-10">
                <div className="flex items-center justify-between gap-4 border-b border-forest/15 pb-5">
                  <span className="font-display text-lg text-leaf italic">
                    {project.number}
                  </span>
                  <span className="text-right text-[10px] tracking-[0.25em] text-leaf uppercase">
                    {project.category}
                  </span>
                </div>

                <h3
                  className={`mt-8 flex min-h-20 items-center font-display text-5xl text-forest italic md:min-h-24 md:text-6xl ${
                    project.logo ? "justify-center" : ""
                  }`}
                >
                  {project.logo ? (
                    <Image
                      src={project.logo}
                      alt={`Logo ${project.name}`}
                      width={500}
                      height={229}
                      sizes="(min-width: 1024px) 260px, 70vw"
                      className="h-20 w-auto max-w-full object-contain md:h-24"
                    />
                  ) : (
                    project.name
                  )}
                </h3>

                <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/75 md:text-lg">
                  {project.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
