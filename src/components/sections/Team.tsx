import { SectionLabel } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { team } from "@/lib/site";

export function Team() {
  return (
    <section id="equipo" className="container-x py-28 md:py-40">
      <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel index="07">Equipo</SectionLabel>
          <h2 className="h-display mt-6 text-[clamp(44px,6.4vw,84px)]">
            Las personas
            <br />
            <span className="text-muted">detrás de Veltrix.</span>
          </h2>
        </div>
        <p className="max-w-[380px] text-base leading-relaxed text-muted">
          Un equipo pequeño que trabaja directamente contigo, desde la primera llamada hasta la entrega.
        </p>
      </Reveal>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m, i) => (
          <Reveal as="li" key={m.name} delay={i * 90}>
            <article
              tabIndex={0}
              className="group relative h-full overflow-hidden rounded-[26px] border border-line bg-surface transition-all duration-500 hover:-translate-y-3 hover:border-green/45 hover:shadow-[0_30px_70px_-20px_rgba(43,255,136,.35)] focus-visible:-translate-y-3"
            >
              <div className="relative grid h-[300px] place-items-center overflow-hidden bg-[radial-gradient(80%_70%_at_50%_110%,rgba(43,255,136,.28),transparent_70%),linear-gradient(#0c120f,#070a08)]">
                <span
                  aria-hidden
                  className="font-display text-[120px] font-semibold tracking-tighter text-transparent transition-all duration-500 [-webkit-text-stroke:1.5px_rgba(43,255,136,.55)] group-hover:scale-90 group-hover:opacity-0 group-focus-visible:opacity-0"
                >
                  {m.initials}
                </span>
                <p className="absolute inset-x-6 bottom-6 translate-y-4 text-[13px] leading-relaxed text-[#c9d2cd] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  {m.bio}
                </p>
              </div>
              <div className="p-6">
                <h3 className="font-display text-[22px] font-medium">{m.name}</h3>
                <p className="mt-1 text-[13px] text-green">{m.role}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {m.skills.map((s) => (
                    <span key={s} className="tag">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
