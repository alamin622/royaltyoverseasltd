"use client";
import { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import * as Dialog from "@radix-ui/react-dialog";
import { Play, X } from "lucide-react";
import type { Video } from "@/data/types";
import { tl, youtubeId, cn } from "@/lib/utils";

function Thumb({ v, onPlay, tall }: { v: Video; onPlay: () => void; tall?: boolean }) {
  const locale = useLocale();
  const t = useTranslations("pages");
  const id = youtubeId(v.url);
  const [loaded, setLoaded] = useState(false);
  return (
    <button type="button" onClick={onPlay} className={cn("group relative block w-full overflow-hidden rounded-3xl bg-navy-900 text-start shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift", tall ? "aspect-[9/16]" : "aspect-video")} aria-label={`${t("play")}: ${tl(v.title, locale)}`}>
      {!loaded && <span aria-hidden className="skeleton absolute inset-0" />}
      {id && <Image src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" onLoad={() => setLoaded(true)} />}
      <span className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
      <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold text-navy-900 shadow-2xl transition-transform duration-500 group-hover:scale-110">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-gold" />
        <Play className="relative size-6 fill-current" />
      </span>
      <span className="absolute inset-x-0 bottom-0 p-4 font-display text-base font-semibold text-white">{tl(v.title, locale)}</span>
    </button>
  );
}

export function VideoGallery({ videos, limit }: { videos: Video[]; limit?: number }) {
  const t = useTranslations("pages");
  const [tab, setTab] = useState<"video" | "short">(videos.some((v) => v.type === "video") ? "video" : "short");
  const [playing, setPlaying] = useState<Video | null>(null);
  const hasBoth = videos.some((v) => v.type === "video") && videos.some((v) => v.type === "short");
  const list = videos.filter((v) => v.type === tab).slice(0, limit);
  const id = playing ? youtubeId(playing.url) : null;

  return (
    <div>
      {hasBoth && (
        <div className="mb-8 flex justify-center">
          <div className="inline-flex rounded-full border border-border bg-surface p-1">
            {(["video", "short"] as const).map((k) => (
              <button key={k} type="button" onClick={() => setTab(k)} className={cn("h-11 rounded-full px-6 text-sm font-semibold transition", tab === k ? "bg-navy-800 text-white dark:bg-gold dark:text-navy-900" : "text-fg")}>
                {k === "video" ? t("tabVideos") : t("tabShorts")}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className={cn("grid gap-4 sm:gap-6", tab === "short" ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3")}>
        {list.map((v) => <Thumb key={v.url} v={v} tall={tab === "short"} onPlay={() => setPlaying(v)} />)}
      </div>
      <Dialog.Root open={!!playing} onOpenChange={(o) => !o && setPlaying(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-navy-950/90 backdrop-blur" />
          <Dialog.Content className={cn("fixed left-1/2 top-1/2 z-[71] w-[min(92vw,1000px)] -translate-x-1/2 -translate-y-1/2", playing?.type === "short" && "w-[min(90vw,420px)]")}>
            <Dialog.Title className="sr-only">{t("play")}</Dialog.Title>
            <Dialog.Close className="absolute -top-14 right-0 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close"><X className="size-5" /></Dialog.Close>
            <div className={cn("overflow-hidden rounded-3xl bg-black shadow-2xl", playing?.type === "short" ? "aspect-[9/16] max-h-[80svh]" : "aspect-video")}>
              {id && <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title="YouTube" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="size-full" />}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
