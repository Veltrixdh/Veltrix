import { HeroCanvas } from "@/components/three/Canvases";
import { ButtonLink } from "@/components/ui/Primitives";
import { ReplayButton } from "@/components/ui/ReplayButton";
import { services, whatsappLink } from "@/lib/site";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate min-h-[100svh] overflow-hidden md:min-h-[820px] lg:h-[100svh] lg:max-h-[1000px]">
      <HeroCanvas className="absolute inset-0 -z-10" />

      {/* Readability veil on small screens where text sits over the scene */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-bg via-bg/80 to-transparent lg:hidden"
      />

      <div className="pointer-events-none relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col px-5 pt-[46vh] pb-28 md:min-h-[820px] md:px-16 md:pt-[42vh] lg:h-full lg:min-h-0 lg:pt-[19vh] lg:pb-0">
        <p className="label fade-in" style={{ "--delay": "200ms" } as React.CSSProperties}>
          Software studio · <b>Colombia → LATAM</b>
        </p>

        <h1 className="h-display mt-5 text-[clamp(64px,12.4vw,178px)] leading-[0.84] tracking-[-0.065em]">
          <span className="line-mask">
            <span className="line-inner" style={{ "--delay": "300ms" } as React.CSSProperties}>
              Software
            </span>
          </span>
          <span className="line-mask lg:pl-[23%]">
            <span className="line-inner text-outline" style={{ "--delay": "450ms" } as React.CSSProperties}>
              del futuro.
            </span>
          </span>
        </h1>

        <div className="pointer-events-auto mt-10 max-w-[440px] lg:absolute lg:bottom-[150px] lg:mt-0">
          <p className="fade-in text-[17px] leading-relaxed font-light text-[#aab5af]" style={{ "--delay": "800ms" } as React.CSSProperties}>
            Veltrix diseña y desarrolla apps, plataformas e inteligencia artificial a medida que escalan a la velocidad
            de tu ambición.
          </p>
          <div className="fade-in mt-8 flex flex-wrap gap-3" style={{ "--delay": "1000ms" } as React.CSSProperties}>
            <ButtonLink href={whatsappLink()} external>
              Iniciar proyecto
            </ButtonLink>
            <ButtonLink href="#servicios" variant="ghost" icon={<span aria-hidden>↓</span>}>
              Ver servicios
            </ButtonLink>
          </div>
        </div>

        <div
          className="glass fade-in pointer-events-auto absolute right-16 bottom-[150px] hidden w-[290px] rounded-[18px] p-5 lg:block"
          style={{ "--delay": "3600ms" } as React.CSSProperties}
        >
          <p className="label text-[10px]">Servicios</p>
          <ul className="mt-3 flex flex-col gap-2.5 text-sm">
            {services.slice(0, 3).map((s, i) => (
              <li key={s.title}>
                <a href="#servicios" className="flex justify-between transition-colors hover:text-green">
                  <span>{s.title}</span>
                  <span className="text-green">0{i + 1}</span>
                </a>
              </li>
            ))}
            <li>
              <a href="#servicios" className="flex justify-between text-muted transition-colors hover:text-ink">
                <span>+{services.length - 3} más</span>
                <span aria-hidden>↗</span>
              </a>
            </li>
          </ul>
        </div>

        <ReplayButton className="pointer-events-auto absolute top-[38vh] right-5 md:right-16 lg:top-[20vh]" />
      </div>

      <div className="absolute inset-x-5 bottom-0 flex h-20 items-center justify-between gap-6 border-t border-line text-[13px] text-muted md:inset-x-16 md:h-24">
        <span>
          <b className="mr-2 font-display text-xl font-medium text-ink md:text-[22px]">
            24<em className="text-green not-italic">h</em>
          </b>
          Respuesta garantizada
        </span>
        <span className="hidden sm:inline">
          <b className="mr-2 font-display text-xl font-medium text-ink md:text-[22px]">
            <em className="text-green not-italic">$</em>0
          </b>
          Presupuesto sin costo
        </span>
        <span className="hidden md:inline">
          <b className="mr-2 font-display text-[22px] font-medium text-ink">0{services.length}</b>
          Especialidades
        </span>
        <span aria-hidden>Desliza ↓</span>
      </div>
    </section>
  );
}
