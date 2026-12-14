"use client";
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check, ChevronDown, Languages } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, localeInfo, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** Language picker: English (default), বাংলা, العربية, Bahasa Melayu. */
export function LangSwitch({ className, full = false, up = false }: { className?: string; full?: boolean; up?: boolean }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t("language")}
        className={cn(
          "inline-flex h-11 items-center gap-1.5 rounded-full border px-3.5 text-sm font-semibold transition-colors sm:gap-2",
          className,
        )}
      >
        <Languages className="size-4 max-[359px]:hidden" aria-hidden />
        <span>{full ? localeInfo[locale].name : localeInfo[locale].short}</span>
        <ChevronDown className={cn("size-3.5 transition-transform max-sm:hidden", open && "rotate-180")} aria-hidden />
      </button>
      <div
        role="menu"
        className={cn(
          "absolute z-[70] min-w-48 origin-top overflow-hidden rounded-2xl border border-border bg-surface p-1.5 text-fg shadow-lift transition-all duration-200",
          up ? "bottom-full mb-2 origin-bottom" : "top-full mt-2",
          up ? "start-0" : "end-0",
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
        )}
      >
        {routing.locales.map((l) => (
          <Link
            key={l}
            role="menuitem"
            href={pathname}
            locale={l}
            hrefLang={localeInfo[l].hreflang}
            lang={l}
            dir={localeInfo[l].dir}
            onClick={() => setOpen(false)}
            className={cn(
              "flex items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors hover:bg-orange/10 hover:text-orange",
              l === locale && "bg-navy-900/5 font-semibold dark:bg-white/5",
            )}
          >
            <span>{localeInfo[l].name}</span>
            {l === locale && <Check className="size-4 text-orange" aria-hidden />}
          </Link>
        ))}
      </div>
    </div>
  );
}
