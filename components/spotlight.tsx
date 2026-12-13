"use client";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/** A card with a soft light that follows the cursor on hover (desktop). */
export function Spotlight({ className, children, color = "243 156 31" }: { className?: string; children: React.ReactNode; color?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || e.pointerType !== "mouse") return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className={cn("group/spot relative isolate overflow-hidden", className)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{ background: `radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgb(${color} / 0.14), transparent 60%)` }}
      />
      {children}
    </div>
  );
}
