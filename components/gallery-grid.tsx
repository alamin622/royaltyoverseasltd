"use client";
import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import { motion, AnimatePresence } from "motion/react";
import { ZoomIn } from "lucide-react";
import { SmartImage } from "./smart-image";
import type { GalleryItem } from "@/data/types";
import { tl, cn } from "@/lib/utils";

const cats = ["all", "send-off", "office", "training", "events", "visit"] as const;
const catKey: Record<string, string> = { all: "catAll", "send-off": "catSendoff", office: "catOffice", training: "catTraining", events: "catEvents", visit: "catVisit" };

export function GalleryGrid({ items, limit, filters = true }: { items: GalleryItem[]; limit?: number; filters?: boolean }) {
  const t = useTranslations("pages");
  const locale = useLocale();
  const [cat, setCat] = useState<string>("all");
  const [index, setIndex] = useState(-1);
  const [shown, setShown] = useState(limit ?? 20);

  const available = cats.filter((c) => c === "all" || items.some((i) => i.category === c));
  const list = useMemo(() => items.filter((i) => cat === "all" || i.category === cat), [items, cat]);
  const visible = list.slice(0, shown);

  return (
    <div>
      {filters && available.length > 2 && (
        <div className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 sm:justify-center">
          {available.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => { setCat(c); setShown(limit ?? 20); }}
              className={cn(
                "h-11 shrink-0 rounded-full border px-5 text-sm font-semibold transition-all",
                cat === c ? "border-navy-800 bg-navy-800 text-white dark:border-gold dark:bg-gold dark:text-navy-900" : "border-border bg-surface text-fg hover:border-orange",
              )}
            >
              {t(catKey[c] as "catAll")}
            </button>
          ))}
        </div>
      )}
      <div className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
        <AnimatePresence mode="popLayout">
          {visible.map((it, i) => (
            <motion.button
              layout
              key={it.src}
              type="button"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              onClick={() => setIndex(i)}
              className="group relative mb-3 block w-full overflow-hidden rounded-2xl sm:mb-4"
              style={{ aspectRatio: `${it.width} / ${it.height}` }}
              aria-label={tl(it.caption, locale)}
            >
              <SmartImage src={it.src} alt={tl(it.caption, locale)} fill sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" wrapperClassName="absolute inset-0" />
              <span className="absolute inset-0 flex items-end bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent p-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="flex w-full items-center justify-between gap-2 text-start text-sm font-medium text-white">
                  <span className="line-clamp-2">{tl(it.caption, locale)}</span>
                  <ZoomIn className="size-5 shrink-0" />
                </span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
      {!limit && list.length > shown && (
        <div className="mt-10 text-center">
          <button type="button" onClick={() => setShown((s) => s + 20)} className="h-12 rounded-full border border-border bg-surface px-8 font-semibold text-fg transition hover:border-orange hover:text-orange">
            +{list.length - shown}
          </button>
        </div>
      )}
      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={visible.map((it) => ({ src: it.src, width: it.width, height: it.height, description: tl(it.caption, locale) }))}
        plugins={[Captions, Counter, Zoom]}
        styles={{ container: { backgroundColor: "rgba(4,11,34,.96)" } }}
      />
    </div>
  );
}
