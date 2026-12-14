"use client";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { ArrowUpRight, Banknote, BedDouble, Clock, UtensilsCrossed, CalendarDays, CalendarCheck, CheckCircle2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SmartImage } from "./smart-image";
import { BrandIcon } from "./social-links";
import { PlaceholderArt } from "./placeholder-art";
import type { Job } from "@/data/types";
import { countryBySlug, formatDate, isJobActive, salaryText, tl, waLink, cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function jobMessage(job: Job, locale: string, hello: string, intro: string) {
  return `${hello}\n${intro}\n${tl(job.title, locale)} — ${tl(job.company, locale)}`;
}

/** Hides itself in the browser once the deadline has passed (the build may be older than today). */
export function useStillActive(job: Job) {
  const [ok, setOk] = useState(true);
  useEffect(() => setOk(isJobActive(job)), [job]);
  return ok;
}

export function JobCard({ job, className }: { job: Job; className?: string }) {
  const t = useTranslations();
  const locale = useLocale();
  const country = countryBySlug(job.country);
  const ok = useStillActive(job);
  if (!ok) return null;

  const facts = [
    job.salary && { icon: Banknote, label: t("jobs.salary"), value: salaryText(job, locale), accent: true },
    job.accommodation && { icon: BedDouble, label: t("jobs.accommodation"), value: tl(job.accommodation, locale) },
    job.duty && { icon: Clock, label: t("jobs.duty"), value: tl(job.duty, locale) },
    job.workDays && { icon: CalendarCheck, label: t("jobs.workDays"), value: tl(job.workDays, locale) },
    job.food && { icon: UtensilsCrossed, label: t("jobs.food"), value: tl(job.food, locale) },
  ].filter(Boolean).slice(0, 4) as { icon: typeof Banknote; label: string; value: string; accent?: boolean }[];
  const many = (job.countries ?? []).map(countryBySlug).filter((c) => !!c);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-border bg-surface shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-orange/40 hover:shadow-lift",
        className,
      )}
    >
      <Link href={`/jobs/${job.slug}`} className="relative block aspect-square overflow-hidden" aria-label={tl(job.title, locale)}>
        {job.poster ? (
          <SmartImage src={job.poster} alt={tl(job.title, locale)} fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" wrapperClassName="absolute inset-0" />
        ) : (
          <PlaceholderArt variant="desert" className="absolute inset-0" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/0 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
        <div className="absolute start-4 top-4 flex gap-2">
          {job.urgent && <span className="rounded-full bg-orange px-3 py-1 text-xs font-bold text-navy-900 shadow">{t("jobs.urgent")}</span>}
        </div>
        {!country && many.length > 0 && (
          <span className="absolute bottom-4 start-4 inline-flex items-center gap-2 rounded-full bg-white/90 py-1.5 pe-3 ps-2 text-sm font-semibold text-navy-900 backdrop-blur">
            <span className="flex -space-x-1.5 rtl:space-x-reverse">
              {many.map((c) => <Image key={c.slug} src={`/images/flags/${c.code}.svg`} alt="" width={22} height={22} className="size-[22px] rounded-full object-cover ring-2 ring-white" />)}
            </span>
            {t("jobs.anyCountry")}
          </span>
        )}
        {country && (
          <span className="absolute bottom-4 start-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-sm font-semibold text-navy-900 backdrop-blur">
            <Image src={`/images/flags/${country.code}.svg`} alt="" width={20} height={14} className="rounded-[2px]" />
            {tl(country.name, locale)}
          </span>
        )}
        <span className="absolute bottom-4 end-4 grid size-11 translate-y-3 place-items-center rounded-full bg-white text-navy-900 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="rtl-flip size-5" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-sm font-medium text-muted">{tl(job.company, locale)}</p>
        <h3 className="mt-1 font-display text-xl font-bold text-fg sm:text-2xl">
          <Link href={`/jobs/${job.slug}`} className="transition-colors hover:text-orange">{tl(job.title, locale)}</Link>
        </h3>
        {facts.length === 0 && job.highlights?.length ? (
          <ul className="mt-5 space-y-2.5">
            {job.highlights.slice(0, 4).map((h) => (
              <li key={h.en} className="flex items-start gap-2.5 text-[15px] text-fg">
                <CheckCircle2 className="mt-0.5 size-[18px] shrink-0 text-orange" />
                {tl(h, locale)}
              </li>
            ))}
          </ul>
        ) : null}
        <dl className={cn("mt-5 grid grid-cols-2 gap-2.5", facts.length === 0 && "hidden")}>
          {facts.map((f) => (
            <div key={f.label} className="rounded-2xl bg-surface-2 px-3 py-2.5 transition-colors group-hover:bg-orange/[0.07]">
              <dt className="flex items-center gap-1.5 text-xs text-muted"><f.icon className="size-3.5" />{f.label}</dt>
              <dd title={f.value} className={cn("mt-0.5 truncate font-display text-[15px] font-bold", f.accent ? "text-orange-600 dark:text-orange" : "text-fg")}>{f.value}</dd>
            </div>
          ))}
        </dl>
        {job.deadline && (
          <p className="mt-4 flex items-center gap-2 text-sm text-muted"><CalendarDays className="size-4" />{t("jobs.deadline")}: {formatDate(job.deadline, locale)}</p>
        )}
        <div className="mt-auto flex gap-2 pt-6">
          <a
            href={waLink(jobMessage(job, locale, t("form.msgHello"), t("form.msgIntro")))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-wa px-4 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#1ebe5a]"
          >
            <BrandIcon name="whatsapp" className="size-4" />
            {t("jobs.applyWhatsapp")}
          </a>
          <Link href={`/jobs/${job.slug}`} aria-label={t("jobs.details")} className="grid size-12 shrink-0 place-items-center rounded-full border border-border text-fg transition-all hover:border-orange hover:text-orange">
            <ArrowUpRight className="rtl-flip size-5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
