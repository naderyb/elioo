"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  animate,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "framer-motion";

type Kind = "video" | "vocals";

type Session = {
  title: string;
  artist: string;
  kind: Kind;
  year: string;
  thumb: string | null;
  href: string | null;
  audio?: string | null;
  label: string;
  grad: string;
};

const SESSIONS: Session[] = [
  {
    title: "All I Want for Christmas",
    artist: "Mariah Carey",
    kind: "video",
    year: "2025",
    thumb: "/covers/all-i-want-for-christmas.jpg",
    href: "/covers/all-i-want-for-christmas.mp4",
    audio: "/covers/all-i-want-for-christmas.mp4",
    label: "#b5d17f",
    grad: "from-leaf to-forest",
  },
  {
    title: "Dancing Queen",
    artist: "ABBA",
    kind: "video",
    year: "2025",
    thumb: "/covers/dancing-queen.jpg",
    href: "/covers/dancing-queen.mp4",
    audio: "/covers/dancing-queen.mp4",
    label: "#9bb88a",
    grad: "from-sage to-leaf",
  },
  {
    title: "Petite prestation, marché d'hiver",
    artist: "Live · Dar El Alia",
    kind: "video",
    year: "2025",
    thumb: "/covers/marche-d-hiver-dar-el-alia.jpg",
    href: "/covers/marche-d-hiver-dar-el-alia.mp4",
    audio: "/covers/marche-d-hiver-dar-el-alia.mp4",
    label: "#c5dc9a",
    grad: "from-gold to-leaf",
  },
  {
    title: "Udmim a theslith",
    artist: "Reprise kabyle",
    kind: "video",
    year: "2025",
    thumb: "/covers/udmim-a-theslith.jpg",
    href: "/covers/udmim-a-theslith.mp4",
    audio: "/covers/udmim-a-theslith.mp4",
    label: "#a9c78e",
    grad: "from-forest to-ink",
  },
];

const KIND_LABEL: Record<Kind, string> = {
  video: "À l'image",
  vocals: "Voix uniquement",
};

const N = SESSIONS.length;

/* ---------- geometry (same units as the SVG viewBox 0 0 120 100) ---------- */
const C = { x: 46, y: 50 }; // record centre
const P = { x: 104, y: 22 }; // tonearm pivot
const ARM = 60; // pivot to needle
const R_REST = 44; // needle radius when parked
const R_FIRST = 29;
const R_LAST = 17;
const RADII = Array.from(
  { length: N },
  (_, k) => R_FIRST - k * ((R_FIRST - R_LAST) / (N - 1)),
);

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// angle (deg) that puts the needle exactly r units from the record centre
function armAngle(r: number) {
  const dx = C.x - P.x;
  const dy = C.y - P.y;
  const D = Math.hypot(dx, dy);
  const base = Math.atan2(dy, dx);
  const a = Math.acos(
    clamp((ARM * ARM + D * D - r * r) / (2 * ARM * D), -1, 1),
  );
  const c1 = base + a;
  const c2 = base - a;
  const lower = Math.sin(c1) > Math.sin(c2) ? c1 : c2;
  return (lower * 180) / Math.PI;
}

function armTransforms(r: number, lift: number) {
  const deg = armAngle(r);
  return {
    arm: `translate(${P.x} ${P.y}) rotate(${deg}) scale(${1 + lift * 0.06})`,
    shadow: `translate(${P.x + lift * 5 + 1} ${P.y + lift * 8 + 1.5}) rotate(${deg})`,
    opacity: 0.32 - lift * 0.1,
  };
}

// where the tonearm cradle sits (under the arm when parked)
const REST_RAD = (armAngle(R_REST) * Math.PI) / 180;
const REST_POST = {
  x: P.x + 40 * Math.cos(REST_RAD),
  y: P.y + 40 * Math.sin(REST_RAD),
};
const GAPS = RADII.slice(0, -1).map(
  (r, k) => ((r + RADII[k + 1]) / 2 / 35) * 50,
);

function PlayIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="ml-0.5 h-4 w-4 fill-current"
      aria-hidden
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
    </svg>
  );
}

function Header() {
  return (
    <>
      <p className="mb-3 flex items-center mt-3 gap-4 text-xs tracking-[0.35em] text-leaf uppercase">
        <span className="h-px w-10 bg-leaf" />
        Mes explorations vocales
      </p>
      <h2 className="font-display text-3xl leading-[1.05] text-forest italic lg:text-[clamp(2rem,7vh,3.5rem)]">
        Avec ma voix, à ma façon, chantées comme les miennes.
      </h2>
    </>
  );
}

function Sleeve({ s }: { s: Session }) {
  return (
    <span className="relative block aspect-square w-12 shrink-0 overflow-hidden rounded-sm bg-forest shadow-[0_8px_18px_rgba(14,26,18,0.3)] lg:w-[clamp(3rem,7.5vh,4.5rem)]">
      {s.thumb ? (
        <Image
          src={s.thumb}
          alt=""
          fill
          sizes="72px"
          className="object-cover contrast-105 saturate-[0.85]"
        />
      ) : (
        <span className={`block h-full w-full bg-linear-to-br ${s.grad}`} />
      )}
    </span>
  );
}

export default function Music() {
  const ref = useRef<HTMLElement>(null);
  const armRef = useRef<SVGGElement>(null);
  const shadowRef = useRef<SVGGElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref);

  // the song the visitor picked (null = needle parked)
  const [selected, setSelected] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const s = selected === null ? null : SESSIONS[selected];

  // tonearm: written straight to the SVG (no React re-render per frame)
  const radius = useMotionValue(R_REST);
  const lift = useMotionValue(1);
  const arm = useTransform(() => armTransforms(radius.get(), lift.get()));
  useMotionValueEvent(arm, "change", (a) => {
    armRef.current?.setAttribute("transform", a.arm);
    shadowRef.current?.setAttribute("transform", a.shadow);
    shadowRef.current?.setAttribute("opacity", String(a.opacity));
  });
  const init = armTransforms(R_REST, 1);

  // lift the arm, swing to the picked groove, then drop the needle
  useEffect(() => {
    const r = selected === null ? R_REST : RADII[selected];
    const down = selected === null ? 1 : playing ? 0 : 0.4;
    let cancelled = false;
    let current: ReturnType<typeof animate> | undefined;
    const run = async () => {
      const t = (duration: number) => ({ duration: reduce ? 0 : duration });
      if (Math.abs(radius.get() - r) > 0.1) {
        current = animate(lift, 1, t(0.25));
        await current;
        if (cancelled) return;
        current = animate(radius, r, t(0.6));
        await current;
        if (cancelled) return;
      }
      current = animate(lift, down, t(0.35));
    };
    run();
    return () => {
      cancelled = true;
      current?.stop();
    };
  }, [selected, playing, reduce, radius, lift]);

  // platter with inertia: spins up on play, slows down on pause
  const rot = useMotionValue(0);
  const speed = useRef(0);
  useAnimationFrame((_, delta) => {
    if (!inView || reduce) return;
    speed.current +=
      ((playing ? 1 : 0) - speed.current) * Math.min(1, delta / 900);
    if (speed.current > 0.001)
      rot.set((rot.get() + speed.current * delta * 0.2) % 360);
  });

  // leaving the section stops the sound
  useEffect(() => {
    if (!inView) audioRef.current?.pause();
  }, [inView]);

  // started straight from the click, so mobile browsers allow the sound
  const toggle = (i: number) => {
    const a = audioRef.current;
    const src = SESSIONS[i].audio;
    if (!a || !src) return;
    if (i === selected && !a.paused) {
      a.pause();
      return;
    }
    if (i !== selected) {
      a.src = src;
      setSelected(i);
    }
    a.play().catch(() => setPlaying(false));
  };

  return (
    <section ref={ref} className="relative bg-paper-deep">
      <div className="flex min-h-svh flex-col justify-center gap-8 px-[clamp(1rem,5vw,3rem)] py-16 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-[clamp(1.25rem,4vw,3.5rem)] lg:px-[clamp(2rem,5vw,4rem)]">
        <div className="lg:hidden">
          <Header />
        </div>

        {/* Turntable */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-[min(100%,78svh)]">
          <div className="tt">
            <div className="tt-platter">
              <motion.div className="tt-strobe" style={{ rotate: rot }} />
            </div>

            <motion.div
              className="tt-record"
              style={{ rotate: rot, willChange: "transform" }}
            >
              <svg viewBox="0 0 100 100" aria-hidden>
                <defs>
                  <path
                    id="ttLabelPath"
                    d="M 50,50 m -11.6,0 a 11.6,11.6 0 1,1 23.2,0 a 11.6,11.6 0 1,1 -23.2,0"
                  />
                </defs>
                <circle
                  cx="50"
                  cy="50"
                  r="47.6"
                  fill="none"
                  stroke="rgba(155,184,138,.35)"
                  strokeWidth=".4"
                />
                {GAPS.map((g) => (
                  <g key={g}>
                    <circle
                      cx="50"
                      cy="50"
                      r={g}
                      fill="none"
                      stroke="#050a07"
                      strokeWidth="1.8"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r={g}
                      fill="none"
                      stroke="rgba(181,209,127,.45)"
                      strokeWidth=".3"
                    />
                  </g>
                ))}
                <circle
                  cx="50"
                  cy="50"
                  r="20.7"
                  fill="none"
                  stroke="#050a07"
                  strokeWidth="1.4"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="15.7"
                  initial={false}
                  animate={{ fill: s?.label ?? "#b5d17f" }}
                  transition={{ duration: 0.6 }}
                />
                <circle
                  cx="50"
                  cy="50"
                  r="14.3"
                  fill="none"
                  stroke="#0e1a12"
                  strokeOpacity=".3"
                  strokeWidth=".3"
                />
                <text
                  fill="#0e1a12"
                  fontFamily="Georgia, serif"
                  fontSize="2.6"
                  letterSpacing=".5"
                >
                  <textPath href="#ttLabelPath">
                    Bilal Ait Sai · COVERS &amp; SESSIONS ·{" "}
                  </textPath>
                </text>
                <circle cx="50" cy="50" r="1.5" fill="#d8e4cb" />
              </svg>
            </motion.div>

            <div className="tt-sheen" />
            <div className="tt-spindle" />

            <svg className="tt-overlay" viewBox="0 0 120 100" aria-hidden>
              <defs>
                <linearGradient id="ttMet" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#d7e6d0" />
                  <stop offset=".5" stopColor="#8aa387" />
                  <stop offset="1" stopColor="#3d5a45" />
                </linearGradient>
                <radialGradient id="ttBase" cx=".35" cy=".3">
                  <stop offset="0" stopColor="#e3efdd" />
                  <stop offset=".6" stopColor="#7f9a7a" />
                  <stop offset="1" stopColor="#2d4636" />
                </radialGradient>
                <filter id="ttBlur">
                  <feGaussianBlur stdDeviation="1" />
                </filter>
              </defs>

              <text
                x="8"
                y="94"
                fill="#9bb88a"
                fontFamily="Georgia, serif"
                fontSize="3"
                letterSpacing=".8"
                opacity=".7"
              >
                Bilal Ait Sai ✦ MODEL 33 ✦ HI-FI
              </text>

              {/* start/stop knob + LED */}
              <circle
                cx="104"
                cy="82"
                r="6"
                fill="url(#ttBase)"
                stroke="#12231a"
                strokeWidth=".6"
              />
              <line
                x1="104"
                y1="82"
                x2="104"
                y2="77.5"
                stroke="#12231a"
                strokeWidth="1"
                strokeLinecap="round"
              />
              <circle cx="90" cy="90" r="1.1" fill="#b5d17f" />

              {/* arm rest */}
              <circle
                cx={REST_POST.x}
                cy={REST_POST.y}
                r="2.4"
                fill="url(#ttBase)"
                stroke="#12231a"
                strokeWidth=".5"
              />

              {/* shadow (grows when the arm is lifted) */}
              <g
                ref={shadowRef}
                transform={init.shadow}
                opacity={init.opacity}
                filter="url(#ttBlur)"
              >
                <rect
                  x="-16"
                  y="-4"
                  width="8"
                  height="8"
                  rx="1.5"
                  fill="#000"
                />
                <rect x="-8" y="-1.1" width="60" height="2.2" fill="#000" />
                <rect
                  x="51"
                  y="-2.6"
                  width="9"
                  height="5.2"
                  rx="1"
                  fill="#000"
                />
              </g>

              {/* tonearm */}
              <g ref={armRef} transform={init.arm}>
                <rect
                  x="-17"
                  y="-4.2"
                  width="9"
                  height="8.4"
                  rx="1.6"
                  fill="#3d5a45"
                  stroke="#12231a"
                  strokeWidth=".4"
                />
                <rect
                  x="-8"
                  y="-1.1"
                  width="60"
                  height="2.2"
                  fill="url(#ttMet)"
                />
                <rect
                  x="51"
                  y="-2.7"
                  width="9"
                  height="5.4"
                  rx="1.1"
                  fill="#2d4636"
                  stroke="#12231a"
                  strokeWidth=".4"
                />
                <rect
                  x="53.5"
                  y="-1.9"
                  width="5"
                  height="3.8"
                  rx=".6"
                  fill="#0e1a12"
                />
                <circle cx="60" cy="0" r=".7" fill="#b5d17f" />
                <circle
                  cx="0"
                  cy="0"
                  r="7"
                  fill="url(#ttBase)"
                  stroke="#12231a"
                  strokeWidth=".6"
                />
                <circle cx="0" cy="0" r="2.2" fill="#12231a" />
              </g>
            </svg>
          </div>
        </div>

        <audio
          ref={audioRef}
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false);
            setSelected(null);
          }}
          onTimeUpdate={(e) => {
            const a = e.currentTarget;
            if (barRef.current && a.duration)
              barRef.current.style.transform = `scaleX(${a.currentTime / a.duration})`;
          }}
        />

        {/* Tracklist */}
        <div className="min-w-0 lg:max-w-md">
          <div className="hidden lg:block">
            <Header />
          </div>

          <p className="text-[10px] tracking-[0.25em] text-ink/60 uppercase lg:mt-[clamp(1rem,3vh,2rem)]">
            Choisissez une reprise · {N} titres
          </p>

          <ol className="mt-3 divide-y divide-forest/15 border-y border-forest/15">
            {SESSIONS.map((t, i) => {
              const current = i === selected;
              const on = current && playing;
              return (
                <li key={t.title}>
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    aria-label={`${on ? "Mettre en pause" : "Écouter"} ${t.title}`}
                    aria-pressed={on}
                    className={`group relative flex w-full items-center gap-4 px-2 py-[clamp(0.6rem,1.4vh,0.9rem)] text-left transition-colors duration-300 ${
                      current ? "bg-paper" : "hover:bg-paper/60"
                    }`}
                  >
                    <Sleeve s={t} />
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-xl leading-tight text-forest">
                        {t.title}
                      </span>
                      <span className="mt-1 block text-[10px] tracking-[0.2em] text-ink/60 uppercase">
                        {t.artist} · {t.year} · {KIND_LABEL[t.kind]}
                      </span>
                    </span>
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                        current
                          ? "bg-forest text-paper"
                          : "border border-forest/30 text-forest group-hover:bg-forest group-hover:text-paper"
                      }`}
                    >
                      {on ? <PauseIcon /> : <PlayIcon />}
                    </span>
                    {current && (
                      <span className="absolute inset-x-0 bottom-0 h-0.5 bg-forest/15">
                        <span
                          ref={barRef}
                          className="block h-full origin-left bg-leaf"
                          style={{ transform: "scaleX(0)" }}
                        />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
