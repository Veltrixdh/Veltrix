import { SectionLabel } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { faq } from "@/lib/site";

export function Faq() {
  return (
    <section id="faq" className="container-x grid gap-12 pb-28 md:pb-40 lg:grid-cols-[420px_1fr] lg:gap-20">
      <Reveal>
        <SectionLabel index="08">FAQ</SectionLabel>
        <h2 className="h-display mt-6 text-[clamp(44px,5vw,72px)]">
          Preguntas
          <br />
          <em className="text-green not-italic">frecuentes.</em>
        </h2>
        <p className="mt-6 text-base text-muted">¿Tienes otra duda? Escríbenos por WhatsApp.</p>
      </Reveal>
      <Reveal delay={120}>
        {faq.map((item, i) => (
          <details key={item.q} className="group border-b border-line py-7" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-medium [&::-webkit-details-marker]:hidden">
              {item.q}
              <span
                aria-hidden
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-300 group-open:rotate-45 group-open:border-green group-open:bg-green group-open:text-on-green"
              >
                +
              </span>
            </summary>
            <p className="mt-4 max-w-[640px] text-[15px] leading-relaxed text-muted">{item.a}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
