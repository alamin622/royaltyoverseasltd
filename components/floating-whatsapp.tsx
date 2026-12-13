"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Phone, X, ArrowUp } from "lucide-react";
import { BrandIcon } from "./social-links";
import { site } from "@/data/site";
import { waLink, cn } from "@/lib/utils";

/** Fixed bottom-right contact button: WhatsApp, with Messenger and Call in a small menu. */
export function FloatingWhatsApp({ labels }: { labels: { whatsapp: string; messenger: string; call: string; close: string; top: string; hello: string } }) {
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 900);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const actions = [
    { href: waLink(labels.hello), label: labels.whatsapp, icon: <BrandIcon name="whatsapp" className="size-5" />, cls: "bg-wa text-white" },
    { href: site.social.messenger, label: labels.messenger, icon: <BrandIcon name="messenger" className="size-5" />, cls: "bg-gradient-to-br from-[#00b2ff] to-[#a033ff] text-white" },
    { href: site.phoneHref, label: labels.call, icon: <Phone className="size-5" />, cls: "bg-orange text-navy-900" },
  ];

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {showTop && !open && (
          <motion.button
            type="button"
            aria-label={labels.top}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="grid size-11 place-items-center rounded-full border border-border bg-surface text-fg shadow-soft hover:text-orange"
          >
            <ArrowUp className="size-5" />
          </motion.button>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {open &&
          actions.map((a, i) => (
            <motion.a
              key={a.label}
              href={a.href}
              target={a.href.startsWith("tel:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: (actions.length - 1 - i) * 0.05 } }}
              exit={{ opacity: 0, y: 16, scale: 0.9 }}
              className="flex items-center gap-3"
            >
              <span className="rounded-full bg-surface px-3 py-1.5 text-sm font-semibold text-fg shadow-soft">{a.label}</span>
              <span className={cn("grid size-12 place-items-center rounded-full shadow-lift", a.cls)}>{a.icon}</span>
            </motion.a>
          ))}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? labels.close : labels.whatsapp}
        className="relative grid size-14 place-items-center rounded-full bg-wa text-white shadow-[0_14px_34px_-10px_rgb(37_211_102/0.8)] transition-transform hover:scale-105 sm:size-16"
      >
        {!open && <span aria-hidden className="absolute inset-0 rounded-full bg-wa animate-pulse-ring" />}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={open ? "x" : "wa"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
            {open ? <X className="size-6" /> : <BrandIcon name="whatsapp" className="size-7 sm:size-8" />}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
