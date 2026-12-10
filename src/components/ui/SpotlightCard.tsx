"use client";

import { useRef } from "react";

/** Glass card with a soft accent spotlight that follows the pointer. */
export function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className="glass group/spot relative h-full overflow-hidden rounded-3xl transition-[border-color,transform] duration-500 hover:border-accent/30"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--x, 50%) var(--y, 0%), rgba(108, 99, 255, 0.14), transparent 60%)",
        }}
      />
      <div className={`relative h-full ${className}`}>{children}</div>
    </div>
  );
}
