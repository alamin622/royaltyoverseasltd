"use client";
import { useState } from "react";
import { useLocale } from "next-intl";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Captions from "yet-another-react-lightbox/plugins/captions";
import { FileDown, ZoomIn } from "lucide-react";
import { SmartImage } from "./smart-image";
import type { Certificate } from "@/data/types";
import { formatDate, tl } from "@/lib/utils";

export function CertificateGrid({ items, labels }: { items: Certificate[]; labels: { validTill: string; download: string } }) {
  const locale = useLocale();
  const [index, setIndex] = useState(-1);
  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c, i) => (
          <figure key={c.image} className="group gold-frame rounded-[28px] p-[2px] shadow-soft transition duration-500 hover:-translate-y-1.5 hover:shadow-lift">
            <div className="h-full rounded-[26px] bg-navy-900 p-4 text-white">
              <button type="button" onClick={() => setIndex(i)} className="relative block w-full overflow-hidden rounded-2xl bg-white" style={{ aspectRatio: `${c.width} / ${c.height}` }} aria-label={tl(c.title, locale)}>
                <SmartImage src={c.image} alt={tl(c.title, locale)} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-contain transition-transform duration-700 group-hover:scale-105" wrapperClassName="absolute inset-0" />
                <span className="absolute inset-0 grid place-items-center bg-navy-950/0 opacity-0 transition group-hover:bg-navy-950/40 group-hover:opacity-100"><ZoomIn className="size-8" /></span>
              </button>
              <figcaption className="px-2 pb-2 pt-4">
                <p className="font-display text-lg font-semibold">{tl(c.title, locale)}</p>
                {c.number && <p className="mt-1 text-sm text-gold">{c.number}</p>}
                {c.validTill && <p className="mt-1 text-sm text-white/60">{labels.validTill}: {formatDate(c.validTill, locale)}</p>}
                {c.pdf && <a href={c.pdf} download className="mt-3 inline-flex h-10 items-center gap-2 rounded-full bg-gold px-4 text-sm font-semibold text-navy-900"><FileDown className="size-4" />{labels.download}</a>}
              </figcaption>
            </div>
          </figure>
        ))}
      </div>
      <Lightbox open={index >= 0} index={index} close={() => setIndex(-1)} slides={items.map((c) => ({ src: c.image, width: c.width, height: c.height, description: tl(c.title, locale) }))} plugins={[Zoom, Captions]} styles={{ container: { backgroundColor: "rgba(4,11,34,.96)" } }} />
    </>
  );
}
