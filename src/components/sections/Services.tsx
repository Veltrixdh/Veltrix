"use client";

import { useRef, useState } from "react";
import { ServicesCanvas } from "@/components/three/Canvases";
import { Arrow, SectionLabel } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { useStickyProgress } from "@/components/ui/useStickyProgress";
import { services } from "@/lib/site";

export function Services() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progress = useStickyProgress(trackRef);
  const [picked, setPicked] = useState(2);
  const active = progress === null ? picked : Math.min(services.length - 1, Math.floor(progress * services.length));

  return (
    <section id="servicios" className="relative pt-24 md:pt-32">
      <div className="container-x flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Reveal>
          <SectionLabel index="02">Servicios</SectionLabel>
          <h2 className="h-display mt-6 text-[clamp(44px,6.4vw,84px)]">
            Todo lo que tu
            <br />
            producto <span className="text-muted">necesita.</span>
          </h2>
        </Reveal>
        <Reveal delay={100} className="max-w-[380px] text-base leading-relaxed text-muted">
          Seis especialidades, un solo equipo. Elegimos la tecnología correcta para tu caso, no la de moda.
        </Reveal>
      </div>

      <div ref={trackRef} className="lg:h-[420vh]">
        <div className="container-x grid gap-8 pt-12 pb-24 lg:sticky lg:top-0 lg:h-screen lg:grid-cols-[1fr_minmax(420px,520px)] lg:items-center lg:gap-14 lg:py-0">
          <ol className="order-2 lg:order-1">
            {services.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title} className="border-t border-line last:border-b">
                  <button
                    type="button"
                    onClick={() => setPicked(i)}
                    aria-expanded={on}
                    className={`grid w-full grid-cols-[48px_1fr_auto] items-center py-5 text-left transition-colors duration-500 md:grid-cols-[70px_1fr_auto] ${
                      on ? "text-ink" : "text-[#3a4540] hover:text-[#7e8a83]"
                    }`}
                  >
                    <span className={`font-mono text-xs ${on ? "text-green" : ""}`}>0{i + 1}</span>
                    <span
                      className={`h-display transition-all duration-500 ${on ? "text-[clamp(30px,3.6vw,50px)]" : "text-[clamp(24px,2.8vw,38px)]"}`}
                    >
                      {s.title}
                    </span>
                    <Arrow className={`h-5 w-5 transition-transform duration-500 ${on ? "rotate-45 text-green" : ""}`} />
                  </button>
                  <div
                    className={`grid transition-all duration-500 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[520px] pb-3 text-[15px] leading-relaxed text-muted md:pl-[70px]">{s.description}</p>
                      <div className="flex flex-wrap gap-2 pb-7 md:pl-[70px]">
                        {s.tags.map((t, k) => (
                          <span key={t} className={`tag ${k < 2 ? "tag-green" : ""}`}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="relative order-1 h-[380px] overflow-hidden rounded-[28px] border border-line bg-[radial-gradient(60%_50%_at_50%_50%,#0d2a1a,#050807_70%)] md:h-[480px] lg:order-2 lg:h-[min(680px,80vh)] lg:rounded-[32px]">
            <ServicesCanvas active={active} className="absolute inset-0" />
            <div className="pointer-events-none absolute top-6 left-7 font-mono text-xs text-muted">
              <b className="font-display text-[28px] font-medium text-green">0{active + 1}</b> / 0{services.length}
            </div>
            <div className="pointer-events-none absolute inset-x-7 bottom-6 flex justify-between">
              <span className="label">{services[active].title}</span>
              <span className="label">
                <b>●</b> 3D
              </span>
            </div>
            {progress !== null && (
              <div className="absolute top-6 right-7 bottom-16 w-px bg-line">
                <div className="w-px bg-green shadow-[0_0_10px_#2BFF88]" style={{ height: `${progress * 100}%` }} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
