"use client";

import { useEffect, useState } from "react";

/** Appears once the bubble has burst and the logo is shown; replays the intro. */
export function ReplayButton({ className = "" }: { className?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timeout: number | undefined;
    const onPhase = (e: Event) => {
      window.clearTimeout(timeout);
      const burst = (e as CustomEvent<string>).detail === "burst";
      if (burst) timeout = window.setTimeout(() => setVisible(true), 2500);
      else setVisible(false);
    };
    window.addEventListener("veltrix:phase", onPhase);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("veltrix:phase", onPhase);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("veltrix:replay"))}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`label flex items-center gap-2 rounded-full border border-line bg-bg/40 px-3 py-2 backdrop-blur transition-all duration-700 hover:border-green/40 hover:text-ink ${
        visible ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      } ${className}`}
    >
      <span aria-hidden>↻</span> Estallar de nuevo
    </button>
  );
}
