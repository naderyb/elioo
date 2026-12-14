import Image from "next/image";
import Reveal from "@/components/useful/Reveal";

const PROJECTS = [
  {
    number: "01",
    category: "Communication créative",
    name: "Cactuvia",
    logo: "/realisations/cactuvia-logo.png",
    pdfUrl: null,
    socialLinks: [
      { platform: "Instagram", href: "https://www.instagram.com/cactuvia" },
    ],
    paragraphs: [
      "Une marque familiale de soins corporels naturels à base de gel de cactus, au sein de laquelle j'explore quotidiennement les différentes facettes de la communication créative.",
      "Depuis son dernier rebranding, je participe activement à la construction de son univers, à travers la création de contenu, la direction artistique, les campagnes marketing, les shootings et la production audiovisuelle.",
    ],
  },
  {
    number: "02",
    category: "Identité visuelle",
    name: "Asghar",
    logo: "/realisations/asghar-logo.png",
    pdfUrl:
      "https://drive.google.com/file/d/1huCfZ7ThlcxtEF-5p7OvcGLCw86G4Ej9/view?usp=drivesdk",
    socialLinks: [],
    paragraphs: [
      "Un savoir-faire artisanal qui avait besoin d'un univers visuel à son image.",
      "L'objectif était de construire une identité cohérente, reconnaissable et fidèle à l'activité de l'artisan, à travers un logo, une carte de visite et différents supports de communication.",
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

                {project.socialLinks.length > 0 && (
                  <div
                    className="mt-8 flex items-center justify-center gap-4"
                    aria-label={`${project.name} sur les réseaux sociaux`}
                  >
                    {project.socialLinks.map(({ platform, href }) => (
                      <a
                        key={platform}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Cactuvia sur ${platform}`}
                        className="flex size-11 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors hover:bg-forest hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                      >
                        {platform === "Instagram" ? (
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            className="size-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          >
                            <rect
                              x="3"
                              y="3"
                              width="18"
                              height="18"
                              rx="5"
                            />
                            <circle cx="12" cy="12" r="4" />
                            <circle
                              cx="17.5"
                              cy="6.5"
                              r="1"
                              fill="currentColor"
                              stroke="none"
                            />
                          </svg>
                        ) : (
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            className="size-5"
                            fill="currentColor"
                          >
                            <path d="M19.6 8.2a7.1 7.1 0 0 1-4.2-1.4v7.4a6.2 6.2 0 1 1-5.3-6.1v3.4a2.8 2.8 0 1 0 1.9 2.7V2.5h3.4a4.8 4.8 0 0 0 4.2 4.4v1.3Z" />
                          </svg>
                        )}
                      </a>
                    ))}
                  </div>
                )}

                {project.pdfUrl && (
                  <a
                    href={project.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-medium text-leaf underline decoration-leaf/40 underline-offset-4 transition-colors hover:text-forest"
                  >
                    Voir le projet complet (PDF)
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
