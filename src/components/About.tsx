import Image from "next/image";
import Reveal from "@/components/useful/Reveal";

type Props = {
  eyebrow: string;
  title: string;
  quote: string;
  credits: [string, string][];
  /** e.g. "/about/portrait.jpg" (file in public/about). null shows a placeholder. */
  photo: string | null;
  photoAlt: string;
};

// Lightweight replacement for the old 3D corridor:
// static layout + one cheap fade-in per block, no scroll-linked animation.
export default function About({
  eyebrow,
  title,
  quote,
  credits,
  photo,
  photoAlt,
}: Props) {
  return (
    <section className="bg-paper-deep px-6 py-24 md:px-16 md:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[0.8fr_1.2fr] md:gap-24">
        <Reveal y={24}>
          <div className="relative mx-auto aspect-4/5 w-full max-w-sm overflow-hidden rounded-t-full bg-linear-to-br from-leaf to-forest">
            {photo ? (
              <Image
                src={photo}
                alt={photoAlt}
                fill
                sizes="(min-width: 768px) 30vw, 85vw"
                className="object-cover"
                style={{ objectPosition: "50% 30%" }}
              />
            ) : (
              <span
                aria-hidden
                className="absolute inset-0 flex items-center justify-center font-display text-8xl text-gold/60 italic"
              >
                e
              </span>
            )}
          </div>
        </Reveal>

        <div>
          <Reveal y={24}>
            <p className="mb-5 text-xs tracking-[0.35em] text-leaf uppercase">
              {eyebrow}
            </p>
            <h2 className="font-display text-5xl leading-[0.95] text-forest italic md:text-7xl">
              {title}
            </h2>
          </Reveal>

          <Reveal y={24} delay={0.1}>
            <p className="mt-8 max-w-xl font-display text-xl leading-snug text-ink/85 md:text-2xl">
              {quote}
            </p>
          </Reveal>

          <Reveal y={24} delay={0.2}>
            <ul className="mt-10 max-w-md">
              {credits.map(([k, v]) => (
                <li key={k} className="flex items-baseline gap-3 py-2">
                  <span className="text-[10px] tracking-[0.3em] text-leaf uppercase">
                    {k}
                  </span>
                  <span className="flex-1 border-b border-dotted border-forest/30" />
                  <span className="font-display text-base text-forest italic">
                    {v}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
