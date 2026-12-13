"use client";
import { useState } from "react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function MapEmbed({ className, title }: { className?: string; title: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={cn("relative overflow-hidden rounded-[28px] border border-border bg-surface-2", className)}>
      {!loaded && <div aria-hidden className="skeleton absolute inset-0" />}
      <iframe
        title={title}
        src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        onLoad={() => setLoaded(true)}
        className="absolute inset-0 size-full border-0 dark:[filter:invert(0.9)_hue-rotate(180deg)_saturate(0.7)]"
      />
    </div>
  );
}

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
