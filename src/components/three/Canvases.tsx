"use client";

import { useEffect, useRef, useState } from "react";

type Disposable = { dispose: () => void };

/**
 * Mounts a Three.js scene into a div on the client only. The scene module is
 * code-split and loaded after hydration so it never blocks the first paint.
 */
function useScene<T extends Disposable>(load: () => Promise<(el: HTMLElement) => T>) {
  const ref = useRef<HTMLDivElement>(null);
  const controller = useRef<T | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    let instance: T | null = null;
    (async () => {
      const { supportsWebGL } = await import("@/lib/three/stage");
      if (!supportsWebGL()) {
        setFailed(true);
        return;
      }
      const mount = await load();
      if (cancelled) return;
      try {
        instance = mount(el);
        controller.current = instance;
        setReady(true);
      } catch (err) {
        console.error(err);
        setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
      instance?.dispose();
      controller.current = null;
    };
    // load is a stable module loader
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ref, controller, ready, failed };
}

const fade = (ready: boolean) =>
  `absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`;

function Fallback() {
  return (
    <div
      aria-hidden
      className="absolute inset-0"
      style={{ background: "radial-gradient(50% 50% at 60% 50%, rgba(43,255,136,.18), transparent 70%)" }}
    />
  );
}

export function HeroCanvas({ className = "" }: { className?: string }) {
  const { ref, ready, failed } = useScene(() => import("@/lib/three/scenes/hero").then((m) => m.mountHero));
  return (
    <div className={`${className}`} aria-hidden>
      {failed ? <Fallback /> : <div ref={ref} data-phase="bubble" className={`${fade(ready)} cursor-pointer`} />}
    </div>
  );
}

export function ServicesCanvas({ active, className = "" }: { active: number; className?: string }) {
  const { ref, controller, ready, failed } = useScene(() =>
    import("@/lib/three/scenes/services").then((m) => m.mountServices),
  );
  useEffect(() => {
    controller.current?.setActive(active);
  }, [active, ready, controller]);
  return (
    <div className={className} aria-hidden>
      {failed ? <Fallback /> : <div ref={ref} className={fade(ready)} />}
    </div>
  );
}

export function ProcessCanvas({ step, className = "" }: { step: number; className?: string }) {
  const { ref, controller, ready, failed } = useScene(() =>
    import("@/lib/three/scenes/process").then((m) => m.mountProcess),
  );
  useEffect(() => {
    controller.current?.setStep(step);
  }, [step, ready, controller]);
  return (
    <div className={className} aria-hidden>
      {failed ? <Fallback /> : <div ref={ref} className={fade(ready)} />}
    </div>
  );
}

export function GlobeCanvas({ className = "" }: { className?: string }) {
  const { ref, ready, failed } = useScene(() => import("@/lib/three/scenes/globe").then((m) => m.mountGlobe));
  return (
    <div className={className} aria-hidden>
      {failed ? <Fallback /> : <div ref={ref} className={fade(ready)} />}
    </div>
  );
}

export function OceanCanvas({ className = "" }: { className?: string }) {
  const { ref, ready, failed } = useScene(() => import("@/lib/three/scenes/ocean").then((m) => m.mountOcean));
  return (
    <div className={className} aria-hidden>
      {failed ? <Fallback /> : <div ref={ref} className={fade(ready)} />}
    </div>
  );
}
