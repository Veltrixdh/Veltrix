"use client";

import { useEffect, useRef, useState } from "react";
import { SectionLabel } from "@/components/ui/Primitives";

const TEXT =
  "Somos un equipo pequeño que trabaja *directamente *contigo, sin intermediarios. Convertimos ideas en productos que escalan: desde la primera llamada hasta el último deploy en producción.";

export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(0);
  const words = TEXT.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = reduced ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      setLit(Math.round(p * words.length));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [words.length]);

  return (
    <section className="container-x py-28 md:py-40">
      <SectionLabel index="01">Quiénes somos</SectionLabel>
      <p ref={ref} className="h-display mt-8 max-w-[1150px] text-[clamp(32px,5vw,64px)] leading-[1.08]">
        {words.map((w, i) => {
          const accent = w.startsWith("*");
          return (
            <span key={i} className={`word ${accent ? "accent" : ""}`} data-on={i < lit}>
              {accent ? w.slice(1) : w}{" "}
            </span>
          );
        })}
      </p>
    </section>
  );
}
