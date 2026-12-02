"use client";

import { useState, type FormEvent } from "react";
import { OceanCanvas } from "@/components/three/Canvases";
import { ButtonLink, SectionLabel, WhatsAppIcon } from "@/components/ui/Primitives";
import { whatsappLink } from "@/lib/site";

export function Contact() {
  const [name, setName] = useState("");
  const [idea, setIdea] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = `Hola Veltrix, soy ${name.trim()}. Mi idea: ${idea.trim()}`;
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contacto" className="relative isolate overflow-hidden border-t border-line">
      <OceanCanvas className="absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_50%_35%,rgba(3,5,4,.8),transparent_75%)]"
      />
      <div className="container-x flex flex-col items-center py-28 text-center md:py-36">
        <SectionLabel index="09">Contacto</SectionLabel>
        <h2 className="h-display mt-8 text-[clamp(60px,10.5vw,150px)] leading-[0.86] tracking-[-0.065em]">
          ¿Listo para
          <br />
          <em className="text-gradient not-italic">despegar?</em>
        </h2>
        <p className="mt-7 max-w-[520px] text-lg text-[#aab5af]">
          Cuéntanos tu idea y continuamos la conversación por WhatsApp. Te respondemos en menos de 24 horas.
        </p>

        <form
          onSubmit={onSubmit}
          className="glass mt-10 grid w-full max-w-[640px] gap-3 rounded-[28px] p-3 text-left sm:grid-cols-[180px_1fr_auto]"
        >
          <label className="sr-only" htmlFor="c-name">
            Tu nombre
          </label>
          <input
            id="c-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre"
            autoComplete="name"
            className="h-12 rounded-full border border-line bg-bg/60 px-5 text-sm outline-none placeholder:text-muted focus:border-green/50"
          />
          <label className="sr-only" htmlFor="c-idea">
            Tu idea
          </label>
          <input
            id="c-idea"
            required
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="¿Qué quieres construir?"
            className="h-12 rounded-full border border-line bg-bg/60 px-5 text-sm outline-none placeholder:text-muted focus:border-green/50"
          />
          <button type="submit" className="btn btn-primary btn-sm h-12 justify-between">
            Enviar
            <span className="btn-icon">
              <WhatsAppIcon />
            </span>
          </button>
        </form>

        <ButtonLink href={whatsappLink()} external variant="ghost" icon={<WhatsAppIcon />} className="mt-5">
          O escríbenos directo
        </ButtonLink>
      </div>
    </section>
  );
}
