"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  useVelocity,
} from "framer-motion";

const SIDES = [
  { href: "/singer", label: "Chanteur" },
  { href: "/community", label: "Community manager" },
];

const indexOf = (path: string) => (path.startsWith("/community") ? 1 : 0);

type Rect = { l: number; r: number };

export default function SideSwitch() {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const [active, setActive] = useState(() => indexOf(pathname));
  const [rects, setRects] = useState<Rect[] | null>(null);

  const box = useRef<HTMLDivElement>(null);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const prev = useRef<number | null>(null);

  // the bubble is two edges, each with its own spring -> it stretches while travelling
  const left = useMotionValue(0);
  const right = useMotionValue(0);
  const width = useTransform([left, right], ([l, r]: number[]) => r - l);
  // squash a little only while the two edges move at different speeds (0 at rest)
  const vl = useVelocity(left);
  const vr = useVelocity(right);
  const scaleY = useTransform([vl, vr], ([a, b]: number[]) =>
    1 - Math.min(0.2, Math.abs(a - b) / 5000),
  );

  // follow the real route (back/forward buttons, logo, direct links)
  useEffect(() => {
    setActive(indexOf(pathname));
  }, [pathname]);

  // measure the two labels (and re-measure on resize / font load)
  useEffect(() => {
    const measure = () =>
      setRects(
        links.current.map((el) =>
          el
            ? { l: el.offsetLeft, r: el.offsetLeft + el.offsetWidth }
            : { l: 0, r: 0 },
        ),
      );
    const ro = new ResizeObserver(measure);
    links.current.forEach((el) => el && ro.observe(el));
    measure();
    return () => ro.disconnect();
  }, []);

  // move the bubble: leading edge fast, trailing edge lags behind (the "drag")
  useEffect(() => {
    if (!rects) return;
    const t = rects[active];
    if (prev.current === null || reduce) {
      left.set(t.l);
      right.set(t.r);
      prev.current = active;
      return;
    }
    const goingRight = active > prev.current;
    const fast = { type: "spring", stiffness: 420, damping: 24 } as const;
    const slow = { type: "spring", stiffness: 110, damping: 15 } as const;
    const a = animate(left, t.l, goingRight ? slow : fast);
    const b = animate(right, t.r, goingRight ? fast : slow);
    prev.current = active;
    return () => {
      a.stop();
      b.stop();
    };
  }, [active, rects, reduce, left, right]);

  return (
    <nav
      aria-label="Choisir un côté"
      className="fixed inset-x-0 top-0 z-40 flex items-start justify-between px-4 pt-4 md:px-8"
    >
      <Link
        href="/"
        className="rounded-full border border-forest/15 bg-paper/90 px-5 py-2 font-display text-xl text-forest italic shadow-sm"
      >
        elioo
      </Link>

      <div
        ref={box}
        className="relative flex rounded-full border border-forest/15 bg-paper/90 p-1 text-[10px] tracking-[0.2em] uppercase shadow-sm md:text-xs"
      >
        {rects && (
          <motion.span
            aria-hidden
            className="absolute top-1 bottom-1 left-0 rounded-full bg-forest"
            style={{ x: left, width, scaleY }}
          />
        )}

        {SIDES.map((s, i) => {
          const on = i === active;
          return (
            <Link
              key={s.href}
              ref={(el) => {
                links.current[i] = el;
              }}
              href={s.href}
              onClick={() => setActive(i)}
              aria-current={on ? "page" : undefined}
              className={`relative z-10 rounded-full px-3 py-2 transition-colors delay-100 duration-200 md:px-5 ${
                on ? "text-paper" : "text-forest/70 hover:text-forest"
              } ${on && !rects ? "bg-forest" : ""}`}
            >
              {s.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
