"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ButtonLink, SectionLabel } from "@/components/ui/Primitives";
import { Reveal } from "@/components/ui/Reveal";
import { whatsappLink } from "@/lib/site";

type Msg = { from: "bot" | "user"; text: string };

// Respuestas de ejemplo: simulan un asistente para un negocio ficticio.
const REPLIES: Record<string, string> = {
  "Ver catálogo":
    "¡Claro! Estas son nuestras categorías más vistas: Tecnología, Hogar y Accesorios. ¿Cuál te muestro primero?",
  "Estado de pedido": "Con gusto lo reviso. ¿Me compartes el número de tu pedido? Lo encuentras en el correo de confirmación.",
  "Agendar cita": "Tengo espacios disponibles mañana a las 10:00 y a las 15:30. ¿Cuál prefieres?",
  "Hablar con asesor": "Te conecto con una persona del equipo. Mientras tanto, ¿me cuentas brevemente en qué te ayudamos?",
};
const FALLBACK =
  "¡Gracias por tu mensaje! Un asistente real se entrena con la información de tu negocio para responder esto al instante.";

const SUGGESTIONS = Object.keys(REPLIES);

export function DemoChat() {
  const [messages, setMessages] = useState<Msg[]>([
    { from: "bot", text: "¡Hola! 👋 Soy el asistente inteligente de Veltrix. ¿En qué podemos ayudarte hoy?" },
  ]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean || typing) return;
    setMessages((m) => [...m, { from: "user", text: clean }]);
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "bot", text: REPLIES[clean] ?? FALLBACK }]);
    }, 900);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
    setInput("");
  };

  return (
    <section id="demo" className="container-x grid items-center gap-16 py-28 md:py-40 lg:grid-cols-2">
      <Reveal>
        <SectionLabel index="04">Demo · Asistente IA</SectionLabel>
        <h2 className="h-display mt-6 text-[clamp(44px,6.4vw,84px)]">
          Pruébalo
          <br />
          <em className="text-green not-italic">tú mismo.</em>
        </h2>
        <p className="mt-6 max-w-[460px] text-[17px] leading-relaxed text-muted">
          Toca una opción o escribe tu mensaje para ver cómo respondería un asistente inteligente adaptado a tu negocio.
        </p>
        <ul className="mt-10 grid gap-4 border-t border-line pt-8 sm:grid-cols-3">
          {[
            ["24/7", "Atiende a tus clientes sin pausas"],
            ["Web + WhatsApp", "Donde ya están tus clientes"],
            ["Tu negocio", "Entrenado con tu información"],
          ].map(([k, v]) => (
            <li key={k}>
              <b className="font-display text-2xl font-medium text-green">{k}</b>
              <span className="mt-1 block text-[13px] text-muted">{v}</span>
            </li>
          ))}
        </ul>
        <ButtonLink
          href={whatsappLink("Hola Veltrix, quiero un asistente con IA para mi negocio.")}
          external
          className="mt-10"
        >
          Quiero uno para mi negocio
        </ButtonLink>
      </Reveal>

      <Reveal delay={150} className="relative mx-auto w-full max-w-[380px] [perspective:1600px]">
        <div aria-hidden className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(43,255,136,.25),transparent)] blur-2xl" />
        <div className="relative rounded-[54px] bg-[linear-gradient(140deg,#2b3530,#0b100d_40%,#1d2621)] p-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,.12),-30px_50px_100px_rgba(0,0,0,.7),0_0_80px_rgba(43,255,136,.15)] transition-transform duration-700 lg:[transform:rotateY(-16deg)_rotateX(6deg)] lg:hover:[transform:rotateY(-4deg)_rotateX(2deg)]">
          <div className="flex h-[640px] flex-col overflow-hidden rounded-[43px] bg-[#060908]">
            <div aria-hidden className="mx-auto mt-3 h-7 w-24 rounded-full bg-black" />
            <div className="flex items-center gap-3 border-b border-line px-4 py-4">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#C6FF3D,#2BFF88)] font-display font-bold text-on-green">
                V
              </span>
              <div>
                <p className="text-[13.5px] font-medium">Veltrix AI Assistant</p>
                <p className="text-[11px] text-green">● En línea · Respuesta inmediata</p>
              </div>
            </div>

            <div ref={listRef} className="flex flex-1 flex-col gap-2.5 overflow-y-auto p-4" aria-live="polite" data-lenis-prevent>
              {messages.map((m, i) => (
                <p
                  key={i}
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-snug ${
                    m.from === "user"
                      ? "self-end rounded-br-sm bg-green text-on-green"
                      : "rounded-bl-sm border border-line bg-[#111814]"
                  }`}
                >
                  {m.text}
                </p>
              ))}
              {typing && (
                <span className="flex w-14 gap-1 rounded-2xl bg-[#111814] p-3" aria-label="Escribiendo">
                  {[0, 1, 2].map((d) => (
                    <i key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-green" style={{ animationDelay: `${d * 120}ms` }} />
                  ))}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 px-4 pb-3">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-full border border-green/35 px-3 py-1.5 text-[11px] text-green transition-colors hover:bg-green/10"
                >
                  {s}
                </button>
              ))}
            </div>
            <form onSubmit={onSubmit} className="mx-3 mb-3 flex h-12 items-center gap-2 rounded-full border border-line bg-[#111814] pr-1.5 pl-4">
              <label htmlFor="demo-input" className="sr-only">
                Escribe un mensaje
              </label>
              <input
                id="demo-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escribe un mensaje…"
                className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-[#4f5c55]"
                autoComplete="off"
              />
              <button type="submit" aria-label="Enviar" className="grid h-9 w-9 place-items-center rounded-full bg-green text-on-green">
                ↑
              </button>
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
