"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Reveal from "@/components/useful/Reveal";

// PLACEHOLDERS: replace with Bilal's real offer.
const SERVICES = [
  {
    title: "Stratégie de contenu",
    text: "Une ligne éditoriale claire et un calendrier de publication qu’on peut vraiment tenir.",
    tag: "Planifier",
    card: "bg-forest text-paper",
    tint: "text-gold",
  },
  {
    title: "Création vidéo",
    text: "Reels, TikTok et formats courts, du tournage au montage.",
    tag: "Créer",
    card: "bg-gold text-ink",
    tint: "text-forest",
  },
  {
    title: "Animation de communauté",
    text: "Réponses, échanges et modération : une vraie présence, pas un robot.",
    tag: "Échanger",
    card: "bg-leaf text-paper",
    tint: "text-gold",
  },
  {
    title: "Suivi & bilans",
    text: "Quelques chiffres utiles, expliqués simplement, pour ajuster chaque mois.",
    tag: "Mesurer",
    card: "bg-sage text-ink",
    tint: "text-forest",
  },
];

const N = SERVICES.length;
const STEPS = ["Écouter", "Planifier", "Publier & mesurer"];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const pad = (n: number) => String(n).padStart(2, "0");

/** scroll progress (0..1) -> card position (0..N-1), dwelling on each card */
function toPosition(x: number) {
  const u = clamp((x - 0.06) / 0.88) * (N - 1);
  if (u >= N - 1) return N - 1;
  const i = Math.floor(u);
  return i + smooth(clamp((u - i - 0.25) / 0.5));
}

function Card({
  i,
  t,
}: {
  i: number;
  t: MotionValue<number>;
}) {
  const s = SERVICES[i];
  // d < 0: swiped away, d = 0: on top, d > 0: waiting underneath
  const x = useTransform(t, (v) => (i - v < 0 ? (i - v) * 150 : 0));
  const y = useTransform(t, (v) => {
    const d = i - v;
    return d < 0 ? d * 70 : d * 28;
  });
  const rotate = useTransform(t, (v) => {
    const d = i - v;
    return d < 0 ? d * 9 : 0;
  });
  const scale = useTransform(t, (v) => {
    const d = i - v;
    return d < 0 ? 1 : 1 - 0.06 * Math.min(d, 3);
  });
  const opacity = useTransform(t, (v) => {
    const d = i - v;
    return d < 0 ? clamp(1 + d * 2.4) : clamp(1 - (d - 1.6) * 2);
  });

  return (
    <motion.article
      className={`absolute inset-0 flex flex-col justify-between rounded-[2rem] p-8 shadow-[0_30px_60px_rgba(14,26,18,0.25)] md:p-10 ${s.card}`}
      style={{
        x,
        y,
        rotate,
        scale,
        opacity,
        zIndex: N - i,
        willChange: "transform, opacity",
      }}
    >
      <div className="flex items-start justify-between">
        <span className={`font-display text-7xl leading-none italic md:text-8xl ${s.tint}`}>
          {pad(i + 1)}
        </span>
        <span className="rounded-full border border-current/30 px-4 py-2 text-[10px] tracking-[0.3em] uppercase opacity-80">
          {s.tag}
        </span>
      </div>

      <div>
        <h3 className="font-display text-4xl leading-[0.95] italic md:text-5xl">
          {s.title}
        </h3>
        <p className="mt-4 max-w-xs opacity-80">{s.text}</p>
      </div>
    </motion.article>
  );
}

function Bar({ i, t }: { i: number; t: MotionValue<number> }) {
  const scaleX = useTransform(t, (v) => clamp(v - i + 1));
  return (
    <span className="h-1 flex-1 overflow-hidden rounded-full bg-forest/15">
      <motion.span
        className="block h-full origin-left rounded-full bg-forest"
        style={{ scaleX }}
      />
    </span>
  );
}

export default function Services() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const p = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });
  const t = useTransform(p, toPosition);
  const counter = useTransform(t, (v) => pad(Math.round(v) + 1));

  return (
    <>
      <section
        ref={ref}
        id="services"
        className="relative bg-paper"
        style={{ height: `${N * 90 + 110}vh` }}
      >
        <div className="sticky top-0 flex h-screen items-center overflow-hidden px-6 pt-16 md:px-16 md:pt-0">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-6 md:grid-cols-[1fr_1.1fr] md:gap-16">
            <div>
              <p className="mb-4 text-xs tracking-[0.35em] text-leaf uppercase md:mb-5">
                Services
              </p>
              <h2 className="font-display text-5xl leading-[0.92] text-forest italic md:text-8xl">
                Ce que je fais, simplement.
              </h2>
              <p className="mt-6 hidden items-baseline gap-3 font-display text-2xl text-forest italic md:flex">
                <motion.span className="tabular-nums">{counter}</motion.span>
                <span className="text-forest/40">/ {pad(N)}</span>
              </p>
            </div>

            <div className="mx-auto w-[min(84vw,440px)]">
              <div className="mb-4 flex gap-2">
                {SERVICES.map((_, i) => (
                  <Bar key={i} i={i} t={t} />
                ))}
              </div>
              <div className="relative h-[min(50vh,500px)] md:h-[min(58vh,520px)]">
                {SERVICES.map((_, i) => (
                  <Card key={i} i={i} t={t} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper px-6 pb-24 md:px-16 md:pb-36">
        <Reveal y={20}>
          <ol className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-forest/15 pt-12 md:flex-row md:items-center md:gap-10">
            {STEPS.map((step, i) => (
              <li
                key={step}
                className="flex items-center gap-4 font-display text-2xl text-forest italic"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-base text-ink not-italic">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </Reveal>
      </section>
    </>
  );
}
