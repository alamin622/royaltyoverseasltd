"use client";
import { useReduceMotion } from "@/lib/use-reduce-motion";
import { useLocale } from "next-intl";
import { motion } from "motion/react";
import { Icon } from "./icon";
import { process } from "@/data/process";
import { tl, num } from "@/lib/utils";

export function ProcessTimeline() {
  const locale = useLocale();
  const reduce = useReduceMotion();
  return (
    <div className="relative">
      {/* connecting line (desktop) */}
      <div aria-hidden className="absolute left-[8%] right-[8%] top-9 hidden h-0.5 bg-border lg:block">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-orange via-gold to-orange"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
      </div>
      {/* connecting line (mobile/tablet) */}
      <div aria-hidden className="absolute bottom-10 start-9 top-10 w-0.5 bg-border lg:hidden" />
      <ol className="relative grid gap-6 lg:grid-cols-6 lg:gap-4">
        {process.map((p, i) => (
          <motion.li
            key={i}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            className="group flex gap-5 lg:flex-col lg:items-center lg:text-center"
          >
            <div className="relative grid size-[72px] shrink-0 place-items-center rounded-full border-4 border-bg bg-surface shadow-soft transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-orange group-hover:text-navy-900">
              <Icon name={p.icon} className="size-7 text-orange-600 transition-colors group-hover:text-navy-900 dark:text-orange" />
              <span className="absolute -end-1 -top-1 grid size-7 place-items-center rounded-full bg-navy-800 text-xs font-bold text-white ring-4 ring-bg dark:bg-gold dark:text-navy-900">
                {num(i + 1, locale)}
              </span>
            </div>
            <div className="pt-2 lg:pt-0">
              <h3 className="font-display text-lg font-bold text-fg">{tl(p.title, locale)}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{tl(p.text, locale)}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
