"use client";
import { useReduceMotion } from "@/lib/use-reduce-motion";
import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import type { Stat } from "@/data/types";
import { num, tl } from "@/lib/utils";

function Count({ to, suffix }: { to: number; suffix?: string }) {
  const locale = useLocale();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReduceMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.8, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return <span ref={ref}>{num(v, locale)}{suffix}</span>;
}

/** Real company numbers only (data/site.ts → stats). Renders nothing while empty. */
export function StatsStrip({ stats }: { stats: Stat[] }) {
  const locale = useLocale();
  if (!stats.length) return null;
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label.en} className="rounded-3xl border border-border bg-surface p-6 text-center shadow-soft">
          <p className="font-display text-4xl font-extrabold text-orange-600 dark:text-orange"><Count to={s.value} suffix={s.suffix} /></p>
          <p className="mt-1 text-sm text-muted">{tl(s.label, locale)}</p>
        </div>
      ))}
    </div>
  );
}
