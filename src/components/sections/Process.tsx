"use client";

import { useRef, useState } from "react";
import { ProcessCanvas } from "@/components/three/Canvases";
import { SectionLabel } from "@/components/ui/Primitives";
import { useStickyProgress } from "@/components/ui/useStickyProgress";
import { processSteps } from "@/lib/site";

export function Process() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progress = useStickyProgress(trackRef);
  const [picked, setPicked] = useState(processSteps.length - 1);
  const step = progress === null ? picked : Math.min(processSteps.length - 1, Math.floor(progress * processSteps.length));

  return (
    <section id="proceso" ref={trackRef} className="relative border-y border-line bg-[#040705] lg:h-[320vh]">
      <div className="relative overflow-hidden lg:sticky lg:top-0 lg:h-screen">
        <ProcessCanvas step={step} className="relative h-[420px] md:h-[520px] lg:absolute lg:inset-0 lg:h-auto" />

        <div className="container-x relative pb-16 lg:pointer-events-none lg:absolute lg:inset-0 lg:flex lg:max-w-none lg:flex-col lg:justify-between lg:px-16 lg:py-[12vh] lg:pb-16">
          <div className="-mt-10 lg:mt-0 lg:max-w-[560px]">
            <SectionLabel index="03">Proceso</SectionLabel>
            <h2 className="h-display mt-6 text-[clamp(44px,6.4vw,84px)]">
              De la idea al <em className="text-green not-italic">lanzamiento</em>, capa por capa.
            </h2>
          </div>

          <ol className="pointer-events-auto mt-10 grid gap-3 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4 lg:gap-4">
            {processSteps.map((p, i) => {
              const state = i === step ? "active" : i < step ? "done" : "todo";
              return (
                <li key={p.title}>
                  <button
                    type="button"
                    onClick={() => setPicked(i)}
                    className={`h-full w-full rounded-[20px] border p-6 text-left backdrop-blur-md transition-all duration-500 ${
                      state === "active"
                        ? "border-green/50 bg-[linear-gradient(160deg,rgba(43,255,136,.14),rgba(10,14,12,.7))]"
                        : "border-line bg-surface/60"
                    }`}
                  >
                    <span className={`flex justify-between font-mono text-xs ${state === "active" ? "text-green" : "text-muted"}`}>
                      <span>0{i + 1}</span>
                      <span>{p.layer}</span>
                    </span>
                    <span className="mt-6 mb-2 block font-display text-[22px] font-medium">{p.title}</span>
                    <span className="block text-[13.5px] leading-relaxed text-muted">{p.description}</span>
                    <span className="mt-5 block h-0.5 bg-white/[.08]">
                      <span
                        className={`block h-full transition-all duration-700 ${
                          state === "todo" ? "w-0" : state === "done" ? "w-full bg-[#2d3a33]" : "w-full bg-green shadow-[0_0_10px_#2BFF88]"
                        }`}
                      />
                    </span>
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
