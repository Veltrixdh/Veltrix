import { Arrow, SectionLabel } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/lib/site";

function Screen({ variant }: { variant: "green" | "lime" }) {
  const tilt = variant === "green" ? "[transform:rotateX(16deg)_rotateY(-16deg)_rotateZ(3deg)]" : "[transform:rotateX(16deg)_rotateY(16deg)_rotateZ(-3deg)]";
  return (
    <div className="absolute inset-0 [perspective:1400px]">
      <div
        aria-hidden
        className={`absolute top-[14%] left-[10%] h-[80%] w-[80%] rounded-[14px] border border-white/10 bg-[#0a0f0c] shadow-[0_50px_90px_rgba(0,0,0,.6)] transition-transform duration-700 ease-out group-hover:[transform:none] ${tilt}`}
      >
        <div className="flex h-7 items-center gap-1.5 border-b border-line px-3">
          {[0, 1, 2].map((i) => (
            <i key={i} className="h-2 w-2 rounded-full bg-[#26302b]" />
          ))}
        </div>
        {variant === "green" ? (
          <div className="grid h-[calc(100%-28px)] grid-cols-[22%_1fr] gap-3 p-4">
            <div className="rounded-md bg-[#0f1612]" />
            <div className="flex flex-col gap-3">
              <div className="h-4 w-2/5 rounded bg-green/80" />
              <div className="grid grid-cols-3 gap-3">
                <div className="h-16 rounded-md bg-[#141c18]" />
                <div className="h-16 rounded-md bg-[#141c18]" />
                <div className="h-16 rounded-md border border-green bg-deep" />
              </div>
              <svg viewBox="0 0 384 140" className="w-full flex-1 rounded-md bg-[#101814]" preserveAspectRatio="none">
                <path d="M10 120 C60 110 80 64 130 72 S220 26 270 44 S350 18 374 12" stroke="#2BFF88" strokeWidth="2.5" fill="none" />
                <path d="M10 120 C60 110 80 64 130 72 S220 26 270 44 S350 18 374 12 V140 H10Z" fill="#2BFF88" opacity=".1" />
              </svg>
            </div>
          </div>
        ) : (
          <div className="flex h-[calc(100%-28px)] flex-col gap-3 p-4">
            <div className="h-1/4 rounded-md bg-[linear-gradient(90deg,#16301f,#0d1511)]" />
            <div className="grid flex-1 grid-cols-4 gap-3">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="flex flex-col gap-2">
                  <div className="flex-1 rounded-md bg-[#141c18]" />
                  <div className="h-2.5 w-1/2 rounded bg-lime/70" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="proyectos" className="container-x pb-28 md:pb-40">
      <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel index="05">Proyectos</SectionLabel>
          <h2 className="h-display mt-6 text-[clamp(44px,6.4vw,84px)]">
            Software real,
            <br />
            <span className="text-muted">en producción.</span>
          </h2>
        </div>
        <p className="max-w-[380px] text-base leading-relaxed text-muted">
          Proyectos reales desarrollados y desplegados por nuestro equipo.
        </p>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 120}>
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-[32px] border border-line bg-surface transition-colors duration-500 hover:border-green/40"
            >
              <div
                className="relative h-[300px] overflow-hidden md:h-[440px]"
                style={{
                  background:
                    p.accent === "green"
                      ? "radial-gradient(70% 70% at 70% 20%, rgba(43,255,136,.22), transparent 70%)"
                      : "radial-gradient(70% 70% at 30% 20%, rgba(198,255,61,.16), transparent 70%)",
                }}
              >
                <Screen variant={p.accent} />
              </div>
              <div className="flex items-end justify-between gap-6 border-t border-line p-7 md:p-8">
                <div>
                  <p className="label">
                    <b>● En vivo</b> · {p.kind}
                  </p>
                  <h3 className="mt-3 mb-2 font-display text-[34px] font-medium tracking-tight">{p.name}</h3>
                  <p className="max-w-[440px] text-sm leading-relaxed text-muted">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tags.map((t, k) => (
                      <span key={t} className={`tag ${k === p.tags.length - 1 ? "tag-green" : ""}`}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-green text-on-green transition-transform duration-500 group-hover:rotate-45">
                  <Arrow className="h-5 w-5" />
                  <span className="sr-only">Visitar {p.name}</span>
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
