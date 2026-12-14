"use client";
import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown, Search, SearchX } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { JobCard } from "./job-card";
import { BrandIcon } from "./social-links";
import type { Job } from "@/data/types";
import { countries } from "@/data/countries";
import { isJobActive, tl, waLink, jobInCountry } from "@/lib/utils";

export function JobsExplorer({ jobs }: { jobs: Job[] }) {
  const t = useTranslations();
  const locale = useLocale();
  const [q, setQ] = useState("");
  const [country, setCountry] = useState("");
  const [cat, setCat] = useState("");

  const live = useMemo(() => jobs.filter((j) => isJobActive(j)), [jobs]);
  const countryOpts = countries.filter((c) => live.some((j) => jobInCountry(j, c.slug)));
  const catOpts = Array.from(new Map(live.map((j) => [j.category.en, j.category])).values());

  const list = live.filter((j) => {
    const s = q.trim().toLowerCase();
    const text = [tl(j.title, locale), tl(j.company, locale), j.title.en, j.company.en].join(" ").toLowerCase();
    return (!s || text.includes(s)) && (!country || jobInCountry(j, country)) && (!cat || j.category.en === cat);
  });

  const sel = "h-14 w-full appearance-none rounded-2xl border border-border bg-surface ps-4 pe-10 text-base text-fg shadow-soft outline-none transition hover:border-fg/20 focus:border-orange";

  return (
    <div>
      <div className="-mt-20 relative z-10 grid gap-3 rounded-[28px] border border-border bg-surface/90 p-3 shadow-lift backdrop-blur-xl sm:grid-cols-[1.6fr_1fr_1fr] sm:p-4">
        <label className="relative">
          <span className="sr-only">{t("jobs.search")}</span>
          <Search className="absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input id="job-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("jobs.search")} className="h-14 w-full rounded-2xl border border-border bg-bg ps-12 pe-4 text-base text-fg outline-none transition focus:border-orange" />
        </label>
        <div className="relative">
          <select id="job-country" aria-label={t("jobs.country")} value={country} onChange={(e) => setCountry(e.target.value)} className={sel}>
            <option value="">{t("jobs.allCountries")}</option>
            {countryOpts.map((c) => <option key={c.slug} value={c.slug}>{tl(c.name, locale)}</option>)}
          </select>
          <ChevronDown className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
        </div>
        <div className="relative">
          <select id="job-category" aria-label={t("jobs.category")} value={cat} onChange={(e) => setCat(e.target.value)} className={sel}>
            <option value="">{t("jobs.allCategories")}</option>
            {catOpts.map((c) => <option key={c.en} value={c.en}>{tl(c, locale)}</option>)}
          </select>
          <ChevronDown className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
        </div>
      </div>

      <p className="mt-8 text-sm font-medium text-muted" aria-live="polite">{t("jobs.results", { count: list.length })}</p>

      {list.length === 0 ? (
        <div className="mt-6 rounded-[28px] border border-dashed border-border bg-surface p-10 text-center">
          <SearchX className="mx-auto size-12 text-muted" />
          <h3 className="mt-4 font-display text-xl font-bold text-fg">{t("jobs.noneTitle")}</h3>
          <p className="mx-auto mt-2 max-w-md text-muted">{t("jobs.noneText")}</p>
          <a href={waLink(t("form.msgHello"))} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-wa px-6 font-semibold text-white"><BrandIcon name="whatsapp" className="size-5" />{t("common.whatsapp")}</a>
        </div>
      ) : (
        <motion.div layout className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((j) => (
              <motion.div key={j.slug} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}>
                <JobCard job={j} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
