"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Progress (0..1) of a tall section scrolling past a sticky inner panel.
 * Returns null while the layout is not "sticky" (below the given breakpoint).
 */
export function useStickyProgress(ref: RefObject<HTMLElement | null>, minWidth = 1024) {
  const [progress, setProgress] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia(`(min-width: ${minWidth}px)`);
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!mq.matches) {
        setProgress(null);
        return;
      }
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      setProgress(total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mq.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", onScroll);
    };
  }, [ref, minWidth]);

  return progress;
}
