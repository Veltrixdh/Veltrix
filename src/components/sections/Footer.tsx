import { Logo } from "@/components/ui/Primitives";
import { nav, services, site, whatsappLink } from "@/lib/site";

export function Footer() {
  const year = 2026;
  return (
    <footer className="border-t border-line">
      <div className="container-x grid gap-10 pt-16 pb-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-[320px] text-[15px] leading-relaxed text-muted">
            Software a medida que escala a la velocidad de tu ambición.
          </p>
        </div>
        <FooterCol title="Navegación" links={nav.map((n) => ({ label: n.label, href: n.href }))} />
        <FooterCol title="Servicios" links={services.slice(0, 4).map((s) => ({ label: s.title, href: "#servicios" }))} />
        <FooterCol
          title="Contacto"
          links={[
            { label: "WhatsApp", href: whatsappLink(), external: true },
            { label: "LinkedIn", href: site.socials.linkedin, external: true },
            { label: "Instagram", href: site.socials.instagram, external: true },
            { label: "GitHub", href: site.socials.github, external: true },
          ]}
        />
      </div>
      <div className="container-x">
        <p
          aria-hidden
          className="bg-[linear-gradient(180deg,#16201a,#030504_92%)] bg-clip-text text-center font-display text-[22vw] leading-[0.8] font-bold tracking-[-0.06em] text-transparent select-none xl:text-[300px]"
        >
          VELTRIX
        </p>
        <div className="flex flex-col justify-between gap-2 border-t border-line py-6 text-[13px] text-muted sm:flex-row">
          <span>© {year} Veltrix. Todos los derechos reservados.</span>
          <span>Hecho en Colombia</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string; external?: boolean }[] }) {
  return (
    <div>
      <h2 className="label mb-5">{title}</h2>
      <ul className="flex flex-col gap-3">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="text-[15px] text-[#c3ccc7] transition-colors hover:text-green"
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
