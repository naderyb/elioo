"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

const TITLE = ["Créatif", "multidisciplinaire"];

/* ---------- floating notification bubbles around the phone ---------- */
function Bubble({
  p,
  a,
  y0,
  y1,
  className,
  children,
}: {
  p: MotionValue<number>;
  a: number;
  y0: number;
  y1: number;
  className: string;
  children: ReactNode;
}) {
  const opacity = useTransform(p, [a, a + 0.07], [0, 1]);
  const scale = useTransform(p, [a, a + 0.07], [0.5, 1]);
  const y = useTransform(p, [0, 1], [y0, y1]);
  return (
    <motion.span
      aria-hidden
      className={`absolute z-20 rounded-full px-3 py-2 text-[11px] whitespace-nowrap shadow-lg md:px-5 md:py-3 md:text-sm ${className}`}
      style={{ opacity, scale, y }}
    >
      {children}
    </motion.span>
  );
}

/* ---------- a comment that appears as you scroll ---------- */
function Comment({
  p,
  a,
  who,
  children,
}: {
  p: MotionValue<number>;
  a: number;
  who: string;
  children: ReactNode;
}) {
  const opacity = useTransform(p, [a, a + 0.06], [0, 1]);
  const y = useTransform(p, [a, a + 0.06], [10, 0]);
  return (
    <motion.div
      className="flex items-center gap-[2.5cqw]"
      style={{ opacity, y }}
    >
      <span className="flex h-[6cqw] w-[6cqw] shrink-0 items-center justify-center rounded-full bg-sage text-[3.8cqw] text-forest uppercase">
        {who}
      </span>
      <span className="rounded-[3cqw] bg-paper-deep px-[3cqw] py-[1.8cqw] text-[4.1cqw] leading-tight text-ink">
        {children}
      </span>
    </motion.div>
  );
}

function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 4.5 6.4 4.5c2.1 0 3.7 1.1 5.6 3.2 1.9-2.1 3.5-3.2 5.6-3.2 3.7 0 5.5 3.9 4 7.3C19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return mobile;
}

export default function CommunityHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const p = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  // text leaves first, then the phone
  const textOpacity = useTransform(p, [0, 0.35], [1, 0]);
  const textY = useTransform(p, [0, 0.6], [0, -90]);

  const phoneOpacity = useTransform(p, [0, 0.78, 1], [1, 1, 0]);
  const phoneRotate = useTransform(
    p,
    [0, 1],
    [reduce ? 0 : -9, reduce ? 0 : 7],
  );
  const phoneScale = useTransform(p, [0, 0.7, 1], [0.94, 0.99, 0.9]);
  const phoneY = useTransform(p, [0, 1], [0, -16]);
  const mobileRise = useTransform(p, [0, 0.45, 1], ["0vh", "-46vh", "-52vh"]);

  // sun rising behind
  const sunY = useTransform(p, [0, 0.8], ["25%", "-8%"]);
  const sunScale = useTransform(p, [0, 0.8], [0.75, 1.1]);

  // phone content
  const likes = useTransform(p, [0, 0.7], [0, 2480]);
  const likesText = useTransform(likes, (v) =>
    Math.round(v).toLocaleString("fr-FR"),
  );
  const heartScale = useTransform(p, [0.18, 0.26, 0.33, 0.4], [0, 1.25, 1, 0]);
  const heartOpacity = useTransform(p, [0.18, 0.22, 0.36, 0.4], [0, 1, 1, 0]);
  const likedOpacity = useTransform(p, [0.24, 0.28], [0, 1]);

  return (
    <section ref={ref} className="relative h-[230vh] md:h-[200vh]">
      <div className="sticky top-0 flex h-screen items-start overflow-hidden px-6 pt-24 md:items-center md:px-16 md:pt-0">
        {/* sun */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[110vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/35 md:left-auto md:right-[-8vw] md:w-[min(120vh,62vw)] md:translate-x-0"
          style={{ y: sunY, scale: sunScale, willChange: "transform" }}
        />

        {/* text */}
        <motion.div
          className="relative z-10 w-full min-w-0 max-w-3xl md:w-auto md:pt-6"
          style={{ y: textY, opacity: textOpacity }}
        >
          <motion.p
            className="mb-4 text-[10px] tracking-[0.25em] md:mb-6 md:text-xs md:tracking-[0.35em] text-leaf uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
          >
            BRANDING · CREATIVE STRATEGY · CONTENT PRODUCTION
          </motion.p>

          <h1
            className="font-display text-[10vw] leading-[0.92] text-forest italic md:text-[5.6rem]"
            aria-label={TITLE.join(" ")}
          >
            {TITLE.map((w, i) => (
              <motion.span
                key={w}
                className="mr-[0.22em] inline-block"
                aria-hidden
                initial={{ opacity: 0, y: 70 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.3 + i * 0.12,
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="mt-5 max-w-sm text-lg text-ink/70 md:mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
          >
            Certaines marques savent exactement qui elles sont. D'autres ont
            simplement besoin qu'on les aide à se retrouver. C'est là que j'aime
            intervenir de la stratégie marketing à la direction artistique, en
            passant par la création de contenu, l'organisation de shootings et
            la production audiovisuelle, j'aime transformer les idées en quelque
            chose de concret, de cohérent et de reconnaissable.
          </motion.p>

          <motion.div
            className="mt-6 flex flex-wrap gap-4 md:mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
          >
            <a
              href="#services"
              className="rounded-full bg-forest px-8 py-4 text-xs tracking-[0.25em] text-paper uppercase transition-transform duration-500 hover:-translate-y-1 hover:bg-leaf"
            >
              Voir les services
            </a>
            <a
              href="#contact"
              className="rounded-full border border-forest/40 px-8 py-4 text-xs tracking-[0.25em] text-forest uppercase transition-all duration-500 hover:-translate-y-1 hover:bg-forest hover:text-paper"
            >
              Me contacter
            </a>
          </motion.div>
        </motion.div>

        {/* phone + bubbles */}
        <motion.div
          className="pointer-events-none absolute bottom-[-26vh] left-1/2 w-[60vw] -translate-x-1/2 md:top-1/2 md:right-[9vw] md:bottom-auto md:left-auto md:w-[min(42vh,28vw)] md:-translate-y-1/2 md:translate-x-0"
          style={{ opacity: phoneOpacity, y: isMobile ? mobileRise : 0 }}
        >
          <Bubble
            p={p}
            a={-0.08}
            y0={20}
            y1={-70}
            className="left-[-24%] top-[4%] bg-gold text-ink md:left-[-85%]"
          >
            Nouveau commentaire ♥
          </Bubble>
          <Bubble
            p={p}
            a={0.12}
            y0={40}
            y1={-110}
            className="right-[-20%] top-[34%] bg-forest text-paper md:right-[-26%]"
          >
            +1 abonné
          </Bubble>
          <Bubble
            p={p}
            a={0.3}
            y0={50}
            y1={-60}
            className="left-[-16%] top-[58%] bg-paper text-forest md:left-[-75%]"
          >
            Réponse envoyée ✓
          </Bubble>
          <Bubble
            p={p}
            a={0.5}
            y0={60}
            y1={-90}
            className="right-[-14%] top-[78%] bg-leaf text-paper md:right-[-18%]"
          >
            Message reçu
          </Bubble>

          <motion.div
            style={{
              rotate: phoneRotate,
              scale: phoneScale,
              y: phoneY,
              willChange: "transform",
            }}
          >
            <div className="aspect-9/18.5 w-full rounded-[clamp(1.4rem,4.6vh,2.4rem)] border-[0.4rem] border-ink bg-paper shadow-[0_30px_60px_rgba(14,26,18,0.35)]">
              <div className="@container h-full w-full overflow-hidden rounded-[inherit]">
                <div className="flex h-full w-full flex-col gap-[3cqw] p-[4.5cqw]">
                  <span className="mx-auto h-[3.6cqw] w-[26cqw] rounded-full bg-ink" />

                  {/* header */}
                  <div className="flex items-center gap-[2.5cqw]">
                    <span className="flex h-[9cqw] w-[9cqw] items-center justify-center rounded-full bg-gold font-display text-[6.9cqw] text-ink italic">
                      e
                    </span>
                    <div className="leading-tight">
                      <p className="text-[5.0cqw] font-medium text-forest">
                        Bilal Ait Sai
                      </p>
                      <p className="text-[3.8cqw] text-leaf">En direct</p>
                    </div>
                  </div>

                  {/* post */}
                  <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[4cqw] bg-linear-to-br from-leaf to-forest">
                    <span
                      aria-hidden
                      className="font-display text-[42.5cqw] text-gold/55 italic"
                    >
                      e
                    </span>
                    <motion.span
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ scale: heartScale, opacity: heartOpacity }}
                    >
                      <Heart className="w-[26cqw] fill-paper drop-shadow-lg" />
                    </motion.span>
                  </div>

                  {/* actions */}
                  <div className="flex items-center gap-[2cqw]">
                    <span className="relative h-[6cqw] w-[6cqw]">
                      <Heart className="absolute inset-0 fill-none stroke-forest stroke-[1.8]" />
                      <motion.span
                        className="absolute inset-0"
                        style={{ opacity: likedOpacity }}
                      >
                        <Heart className="h-full w-full fill-leaf" />
                      </motion.span>
                    </span>
                    <motion.span className="text-[4.5cqw] font-medium text-forest tabular-nums">
                      {likesText}
                    </motion.span>
                    <span className="text-[4.5cqw] text-forest/60">
                      mentions j'aime
                    </span>
                  </div>

                  {/* comments */}
                  <div className="flex flex-col gap-[2cqw]">
                    <Comment p={p} a={0.2} who="s">
                      Trop beau, merci !
                    </Comment>
                    <Comment p={p} a={0.34} who="m">
                      C'est pour quand la suite ?
                    </Comment>
                    <Comment p={p} a={0.48} who="e">
                      Bientôt, promis ♥
                    </Comment>
                  </div>

                  <span className="mt-auto h-[8cqw] rounded-full bg-paper-deep" />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
