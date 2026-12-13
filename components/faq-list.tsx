"use client";
import * as Accordion from "@radix-ui/react-accordion";
import { Plus, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import type { Faq } from "@/data/types";
import { tl, cn } from "@/lib/utils";

export function FaqList({ faqs, withFilters = false }: { faqs: Faq[]; withFilters?: boolean }) {
  const locale = useLocale();
  const t = useTranslations("pages");
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("all");
  const cats = ["all", ...Array.from(new Set(faqs.map((f) => f.category)))];
  const label = (c: string) => t(`faqCat${c[0].toUpperCase()}${c.slice(1)}` as "faqCatAll");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return faqs.filter(
      (f) => (cat === "all" || f.category === cat) && (!s || (tl(f.q, locale) + " " + tl(f.a, locale)).toLowerCase().includes(s)),
    );
  }, [faqs, q, cat, locale]);

  return (
    <div>
      {withFilters && (
        <div className="mb-8 space-y-4">
          <label className="relative block">
            <span className="sr-only">{t("faqSearch")}</span>
            <Search className="absolute start-5 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <input
              id="faq-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t("faqSearch")}
              className="h-14 w-full rounded-full border border-border bg-surface ps-14 pe-5 text-base text-fg shadow-soft outline-none transition focus:border-orange"
            />
          </label>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={cn(
                  "h-11 shrink-0 rounded-full border px-5 text-sm font-semibold transition-all",
                  cat === c ? "border-navy-800 bg-navy-800 text-white dark:border-gold dark:bg-gold dark:text-navy-900" : "border-border bg-surface text-fg hover:border-orange",
                )}
              >
                {label(c)}
              </button>
            ))}
          </div>
        </div>
      )}
      {list.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-border p-10 text-center text-muted">{t("faqNone")}</p>
      ) : (
        <Accordion.Root type="single" collapsible defaultValue="0" className="space-y-3">
          {list.map((f, i) => (
            <Accordion.Item
              key={tl(f.q, "en")}
              value={String(i)}
              className="overflow-hidden rounded-3xl border border-border bg-surface shadow-soft transition-all hover:border-orange/40 data-[state=open]:border-orange/50"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex min-h-16 w-full items-center justify-between gap-4 px-6 py-4 text-start font-display text-base font-semibold text-fg sm:text-lg">
                  {tl(f.q, locale)}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface-2 transition-all duration-300 group-hover:bg-orange/15 group-data-[state=open]:rotate-45 group-data-[state=open]:bg-orange group-data-[state=open]:text-navy-900">
                    <Plus className="size-4" />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[acc-up_250ms_ease] data-[state=open]:animate-[acc-down_300ms_ease]">
                <p className="px-6 pb-6 text-[15px] leading-relaxed text-muted sm:text-base">{tl(f.a, locale)}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      )}
    </div>
  );
}
