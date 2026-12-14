"use client";
import { useReduceMotion } from "@/lib/use-reduce-motion";
import { motion, useScroll, useTransform } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, ShieldCheck, MapPin, MessageCircle, ChevronDown, BedDouble, Banknote } from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Button } from "../ui/button";
import { BrandIcon } from "../social-links";
import { Stars } from "./stars";
import { GlobeScene } from "./globe-scene";
import type { Job } from "@/data/types";
import { cn, salaryText, tl, waLink } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero({ job, countryName, countryCode }: { job?: Job; countryName?: string; countryCode?: string }) {
  const t = useTranslations();
  const locale = useLocale();
  const reduce = useReduceMotion();
  const { scrollY } = useScroll();
  const yArt = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 80]);
  const fade = useTransform(scrollY, [0, 500], [1, reduce ? 1 : 0.3]);

  const up = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } };

  return (
    <section className="relative isolate overflow-hidden bg-hero text-white">
      <Stars count={70} className="absolute inset-0 -z-10" />
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden className="absolute -right-40 top-1/3 -z-10 size-[520px] rounded-full bg-royal/30 blur-[120px]" />
      <div aria-hidden className="absolute -left-32 bottom-0 -z-10 size-[420px] rounded-full bg-orange/15 blur-[120px]" />

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:min-h-[92svh] lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:px-8 lg:pb-20 lg:pt-36">
        <motion.div style={{ opacity: fade }} className="relative z-10 text-center lg:text-start">
          <motion.p {...up(0.1)} className="mx-auto inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-sm font-semibold text-gold lg:mx-0">
            <ShieldCheck className="size-4" />
            {t("hero.badge")}
          </motion.p>

          <h1 className="mt-6 font-display text-[clamp(1.85rem,4.2vw+0.6rem,3.5rem)] font-extrabold leading-[1.12] tracking-tight">
            <motion.span {...up(0.2)} className="block sm:whitespace-nowrap">{t("hero.title1")}</motion.span>
            <motion.span {...up(0.32)} className="text-gradient-gold block pb-2">{t("hero.title2")}</motion.span>
          </h1>

          <motion.p {...up(0.45)} className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg lg:mx-0">
            {t("hero.text")}
          </motion.p>

          <motion.div {...up(0.58)} className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <Button asChild size="lg" className="group">
              <Link href="/jobs">
                {t("hero.ctaJobs")}
                <ArrowRight className="rtl-flip transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="ghostLight">
              <a href={waLink(t("form.msgHello"))} target="_blank" rel="noopener noreferrer">
                <BrandIcon name="whatsapp" className="text-wa" />
                {t("hero.ctaWhatsapp")}
              </a>
            </Button>
          </motion.div>

          <motion.ul {...up(0.7)} className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-white/70 lg:justify-start">
            {[
              { icon: ShieldCheck, text: t("hero.trust1") },
              { icon: MapPin, text: t("hero.trust2") },
              { icon: MessageCircle, text: t("hero.trust3") },
            ].map(({ icon: I, text }) => (
              <li key={text} className="flex items-center gap-2">
                <I className="size-4 text-orange" />
                {text}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <div className="mx-auto w-full max-w-[560px] lg:relative">
          {/* Phones/tablets: the globe sits behind the title as a soft backdrop. Desktop: its own column. */}
          <motion.div style={{ y: yArt }} className="pointer-events-none absolute left-1/2 top-[5.5rem] -z-[1] w-[118vw] max-w-[640px] -translate-x-1/2 opacity-[0.42] sm:top-20 sm:w-[92vw] lg:pointer-events-auto lg:static lg:z-auto lg:w-full lg:max-w-none lg:translate-x-0 lg:opacity-100">
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease, delay: 0.2 }}
              className="animate-float"
            >
              <GlobeScene
                label={t("globe.label")}
                cities={(["dhaka", "saudi", "kuwait", "dubai", "malaysia", "singapore", "italy", "greece"] as const).map((id) => ({ id, label: t(`globe.${id}`) }))}
              />
            </motion.div>
          </motion.div>

          {job && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.9, ease }}
              className="glass relative mx-auto w-full max-w-[380px] rounded-3xl p-4 shadow-2xl lg:absolute lg:-bottom-2 lg:-left-10 lg:mx-0 lg:w-[330px]"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-wa">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-wa opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-wa" />
                  </span>
                  {t("hero.hiringNow")}
                </span>
                {job.urgent && <span className="rounded-full bg-orange px-2.5 py-0.5 text-[11px] font-bold text-navy-900">{t("jobs.urgent")}</span>}
              </div>
              <div className="mt-3 flex gap-3">
                {job.poster && (
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl ring-1 ring-white/20">
                    <Image src={job.poster} alt="" fill sizes="64px" className="object-cover" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 text-xs text-white/60">
                    {countryCode && <Image src={`/images/flags/${countryCode}.svg`} alt="" width={18} height={12} className="rounded-[2px]" />}
                    {countryName}
                  </p>
                  <p className="truncate font-display text-lg font-bold">{tl(job.title, locale)}</p>
                  <p className="truncate text-xs text-white/60">{tl(job.company, locale)}</p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                {job.salary && (
                  <div className="rounded-xl bg-white/[0.07] px-3 py-2">
                    <p className="flex items-center gap-1 text-white/55"><Banknote className="size-3.5" />{t("jobs.salary")}</p>
                    <p className="mt-0.5 font-display text-base font-bold text-gold">{salaryText(job, locale)}</p>
                  </div>
                )}
                {job.accommodation && (
                  <div className="rounded-xl bg-white/[0.07] px-3 py-2">
                    <p className="flex items-center gap-1 text-white/55"><BedDouble className="size-3.5" />{t("jobs.accommodation")}</p>
                    <p className="mt-0.5 font-display text-base font-bold">{tl(job.accommodation, locale)}</p>
                  </div>
                )}
              </div>
              <Link
                href={`/jobs/${job.slug}`}
                className="group mt-3 flex h-11 items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-navy-900 transition-colors hover:bg-gold-300"
              >
                {t("jobs.details")}
                <ArrowRight className="rtl-flip size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          )}
        </div>
      </div>

      <a href="#next" aria-label={t("hero.scroll")} className={cn("absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs text-white/50 hover:text-white lg:flex")}>
        {t("hero.scroll")}
        <ChevronDown className="size-4 animate-bounce" />
      </a>
      <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute -bottom-px left-0 h-10 w-full text-bg sm:h-16">
        <path d="M0 80V40C240 0 480 0 720 26s480 40 720 0v54Z" fill="currentColor" />
      </svg>
    </section>
  );
}
