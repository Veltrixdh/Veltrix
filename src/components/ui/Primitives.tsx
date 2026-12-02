import type { ReactNode } from "react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 font-display text-[15px] font-semibold tracking-[0.34em] ${className}`}>
      <svg width="30" height="27" viewBox="0 0 100 90" aria-hidden className="drop-shadow-[0_0_8px_rgba(43,255,136,.55)]">
        <defs>
          <linearGradient id="vlogo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#C6FF3D" />
            <stop offset=".55" stopColor="#2BFF88" />
            <stop offset="1" stopColor="#0E7A43" />
          </linearGradient>
        </defs>
        <path d="M0 0h28l22 46L72 0h28L58 88H42z" fill="url(#vlogo-g)" />
        <path d="M18 36l66-18-7 14-55 15z" fill="#030504" />
      </svg>
      VELTRIX
    </span>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className={className}>
      <path d="M3.5 10.5l7-7M5 3.5h5.5V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
  icon?: ReactNode;
  external?: boolean;
  className?: string;
};

export function ButtonLink({ href, children, variant = "primary", size = "md", icon, external, className = "" }: ButtonProps) {
  return (
    <a
      href={href}
      className={`btn ${variant === "primary" ? "btn-primary" : ""} ${size === "sm" ? "btn-sm" : ""} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      <span className="btn-icon">{icon ?? <Arrow />}</span>
    </a>
  );
}

export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <span className="label">
      <b>{index}</b> — {children}
    </span>
  );
}

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.3Z" />
    </svg>
  );
}
