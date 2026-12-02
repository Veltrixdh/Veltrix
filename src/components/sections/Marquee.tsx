import { stack } from "@/lib/site";

export function Marquee() {
  const items = [...stack, ...stack];
  return (
    <section aria-label="Tecnologías" className="flex items-center gap-10 overflow-hidden border-y border-line py-10">
      <p className="label hidden shrink-0 pl-16 xl:block">Stack con el que construimos</p>
      <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="marquee-track flex w-max gap-14">
          {items.map((t, i) => (
            <li
              key={i}
              aria-hidden={i >= stack.length}
              className="flex items-center gap-14 font-display text-2xl font-medium tracking-tight text-[#4c5852]"
            >
              {t}
              <span className="text-sm text-green">✦</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
