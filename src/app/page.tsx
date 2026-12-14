import Link from "next/link";

export default function ChooseSide() {
  return (
    <main className="relative flex min-h-screen flex-col md:flex-row">
      <p className="pointer-events-none absolute top-6 left-1/2 z-10 -translate-x-1/2 font-display text-3xl text-paper italic mix-blend-difference md:top-8">
        Bilal Ait Sai
      </p>

      {/* Singer side */}
      <Link
        href="/singer"
        className="group relative flex min-h-[50vh] flex-1 items-end overflow-hidden bg-forest px-6 pt-24 pb-12 text-paper transition-[flex-grow] duration-700 ease-out md:min-h-screen md:px-16 md:pb-20 md:hover:flex-[1.35]"
      >
        <svg
          viewBox="0 0 200 200"
          aria-hidden
          className="spin-slow pointer-events-none absolute -top-10 -right-10 w-[60vw] max-w-100 opacity-40 transition-opacity duration-700 group-hover:opacity-70 md:top-1/2 md:right-10 md:-translate-y-1/2"
        >
          <circle cx="100" cy="100" r="98" className="fill-ink" />
          {[78, 62, 46].map((r) => (
            <circle
              key={r}
              cx="100"
              cy="100"
              r={r}
              className="fill-none stroke-sage"
              strokeOpacity="0.45"
            />
          ))}
          <circle cx="100" cy="100" r="26" className="fill-gold" />
          <circle cx="100" cy="100" r="3" className="fill-paper" />
        </svg>

        <div className="relative max-w-sm">
          <p className="mb-4 text-xs tracking-[0.35em] text-gold uppercase">
            01 · Côté artistique
          </p>
          <h2 className="font-display text-6xl leading-[0.9] italic md:text-7xl">
            L&apos;artiste
          </h2>
          <p className="mt-5 text-paper/75">
            Reprises, voix, courts-métrages. L&apos;univers de Bilal, fait avec
            lenteur.
          </p>
          <span className="mt-8 inline-block rounded-full border border-paper/40 px-6 py-3 text-xs tracking-[0.25em] uppercase transition-colors duration-500 group-hover:bg-paper group-hover:text-forest">
            Entrer →
          </span>
        </div>
      </Link>

      {/* Community manager side */}
      <Link
        href="/community"
        className="group relative flex min-h-[50vh] flex-1 items-end overflow-hidden bg-paper-deep px-6 pt-24 pb-12 text-forest transition-[flex-grow] duration-700 ease-out md:min-h-screen md:px-16 md:pt-24 md:pb-20 md:hover:flex-[1.35]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute top-4 right-4 flex flex-col items-end gap-2 md:gap-3 md:top-1/2 md:right-10 md:-translate-y-1/2"
        >
          <span className="float-y rounded-full bg-gold px-3 py-2 text-xs text-ink md:px-5 md:py-3 md:text-sm">
            Nouveau commentaire ♥
          </span>
          <span
            className="float-y rounded-full bg-forest px-3 py-2 text-xs text-paper md:px-5 md:py-3 md:text-sm"
            style={{ animationDelay: "-2s" }}
          >
            La communauté grandit
          </span>
          <span
            className="float-y hidden rounded-full bg-paper px-3 py-2 text-xs text-forest md:inline-block md:px-5 md:py-3 md:text-sm"
            style={{ animationDelay: "-4s" }}
          >
            Réponse en 5 min
          </span>
        </div>

        <div className="relative max-w-sm">
          <p className="mb-4 text-xs tracking-[0.35em] text-leaf uppercase">
            02 · Côté pro
          </p>
          <h2 className="font-display text-5xl leading-[0.9] italic md:text-7xl">
            Le Créatif
          </h2>
          <p className="mt-5 text-ink/70">
            Stratégie, contenu et animation de communauté pour les marques et
            les artistes.
          </p>
          <span className="mt-8 inline-block rounded-full border border-forest/40 px-6 py-3 text-xs tracking-[0.25em] uppercase transition-colors duration-500 group-hover:bg-forest group-hover:text-paper">
            Entrer →
          </span>
        </div>
      </Link>
    </main>
  );
}
