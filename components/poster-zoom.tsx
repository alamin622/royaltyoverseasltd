"use client";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import { Maximize2 } from "lucide-react";
import { SmartImage } from "./smart-image";

export function PosterZoom({ src, alt, zoomLabel }: { src: string; alt: string; zoomLabel: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="group relative block w-full overflow-hidden rounded-[28px] border border-border bg-surface shadow-lift lg:sticky lg:top-28" aria-label={zoomLabel}>
        <SmartImage src={src} alt={alt} width={1254} height={1254} sizes="(min-width:1024px) 600px, 100vw" className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]" />
        <span className="absolute bottom-4 end-4 inline-flex h-11 items-center gap-2 rounded-full bg-navy-900/80 px-4 text-sm font-semibold text-white backdrop-blur transition group-hover:bg-orange group-hover:text-navy-900">
          <Maximize2 className="size-4" />{zoomLabel}
        </span>
      </button>
      <Lightbox open={open} close={() => setOpen(false)} slides={[{ src, alt }]} plugins={[Zoom]} carousel={{ finite: true }} render={{ buttonPrev: () => null, buttonNext: () => null }} styles={{ container: { backgroundColor: "rgba(4,11,34,.96)" } }} />
    </>
  );
}
