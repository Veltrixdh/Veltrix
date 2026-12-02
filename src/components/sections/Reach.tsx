import { GlobeCanvas } from "@/components/three/Canvases";
import { SectionLabel } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/lib/site";

export function Reach() {
  return (
    <section aria-labelledby="reach-title" className="relative overflow-hidden border-t border-line lg:h-[860px]">
      <GlobeCanvas className="relative h-[460px] md:h-[560px] lg:absolute lg:inset-0 lg:h-auto" />
      <div className="container-x relative pb-24 lg:absolute lg:inset-0 lg:max-w-none lg:px-16 lg:py-32 lg:pb-24">
        <Reveal className="lg:max-w-[520px]">
          <SectionLabel index="06">Alcance</SectionLabel>
          <h2 id="reach-title" className="h-display mt-6 text-[clamp(44px,6.4vw,84px)]">
            Desde Colombia
            <br />
            para <em className="text-green not-italic">el mundo.</em>
          </h2>
          <p className="mt-6 max-w-[430px] text-[17px] leading-relaxed text-muted">
            Trabajamos de forma remota con clientes en cualquier zona horaria. Un equipo pequeño, directo, sin
            intermediarios.
          </p>
        </Reveal>
        <Reveal delay={150} className="mt-12 grid max-w-[460px] grid-cols-2 lg:absolute lg:bottom-24 lg:mt-0">
          {[
            [`${projects.length}`, "+", "Productos en producción"],
            ["24", "h", "Tiempo máximo de respuesta"],
          ].map(([n, s, l]) => (
            <div key={l} className="border-t border-line py-6">
              <b className="font-display text-6xl leading-none font-medium tracking-tight">
                {n}
                <em className="text-green not-italic">{s}</em>
              </b>
              <span className="mt-2 block text-[13px] text-muted">{l}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
