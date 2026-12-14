"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import Snap from "lenis/snap";

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.09 });
    const snap = new Snap(lenis, {
      type: "proximity",
      distanceThreshold: "40%",
      duration: 0.8,
    });
    let raf: number;
    let snapTarget: HTMLElement | null = null;
    let removeSnapTarget: (() => void) | null = null;

    const updateSnapTarget = () => {
      const target = document.querySelector<HTMLElement>(
        '[data-scroll-snap="about"]',
      );
      if (target === snapTarget) return;

      removeSnapTarget?.();
      snapTarget = target;
      removeSnapTarget = target
        ? snap.addElement(target, { align: "start" })
        : null;
    };

    updateSnapTarget();
    const observer = new MutationObserver(updateSnapTarget);
    observer.observe(document.body, { childList: true, subtree: true });

    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      removeSnapTarget?.();
      snap.destroy();
      lenis.destroy();
    };
  }, []);

  return null;
}
