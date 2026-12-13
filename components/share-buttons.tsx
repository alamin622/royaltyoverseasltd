"use client";
import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { BrandIcon } from "./social-links";

export function ShareButtons({ title, labels }: { title: string; labels: { share: string; copy: string; copied: string } }) {
  const [copied, setCopied] = useState(false);
  const url = () => window.location.href;
  const btn = "grid size-11 place-items-center rounded-full border border-border bg-surface text-fg transition hover:-translate-y-0.5 hover:border-orange hover:text-orange";
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm font-semibold text-muted">{labels.share}</span>
      <button type="button" className={btn} aria-label="Facebook" onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url())}`, "_blank", "noopener")}>
        <BrandIcon name="facebook" className="size-4" />
      </button>
      <button type="button" className={btn} aria-label="WhatsApp" onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${url()}`)}`, "_blank", "noopener")}>
        <BrandIcon name="whatsapp" className="size-4" />
      </button>
      <button
        type="button"
        className={`${btn} w-auto gap-2 px-4 text-sm font-semibold`}
        onClick={async () => {
          try { await navigator.clipboard.writeText(url()); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
        }}
      >
        {copied ? <Check className="size-4 text-wa" /> : <Link2 className="size-4" />}
        {copied ? labels.copied : labels.copy}
      </button>
    </div>
  );
}
