"use client";

import { useEffect, useState } from "react";

export type ScrollStage = {
  /** Continuous stage value in [0, numStages - 1] */
  stage: number;
  /** Normalized scroll progress in [0, 1] */
  progress: number;
};

/**
 * RAF-throttled scroll listener that maps document scroll into a continuous
 * stage value. Uses `document.documentElement.scrollHeight` minus viewport so
 * the last stage aligns to the bottom of the page.
 */
export function useScrollStage(numStages: number): ScrollStage {
  const [state, setState] = useState<ScrollStage>({ stage: 0, progress: 0 });

  useEffect(() => {
    if (typeof window === "undefined") return;

    let raf = 0;
    let pending = false;

    const read = () => {
      pending = false;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const stage = p * (numStages - 1);
      setState({ stage, progress: p });
    };

    const onScroll = () => {
      if (pending) return;
      pending = true;
      raf = requestAnimationFrame(read);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    read();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [numStages]);

  return state;
}

/**
 * Smooth-scroll the window to a normalized progress value (0..1). Respects
 * prefers-reduced-motion by jumping directly when it is set.
 */
export function scrollToProgress(p: number) {
  if (typeof window === "undefined") return;
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  const y = Math.max(0, Math.min(max, p * max));
  const reduce =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
}
