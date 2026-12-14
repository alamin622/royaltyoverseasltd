import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { L, Job } from "@/data/types";
import { jobs } from "@/data/jobs";
import { services } from "@/data/services";
import { countries } from "@/data/countries";
import { site } from "@/data/site";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type Loc = "bn" | "en";

/** Pick the right language from a { bn, en } object. */
export function tl(value: L | undefined, locale: string): string {
  if (!value) return "";
  return value[locale as keyof L] || value.en || value.bn;
}

/** Today as YYYY-MM-DD in Bangladesh time. */
export function todayBD(now = new Date()): string {
  return new Date(now.getTime() + 6 * 3600 * 1000).toISOString().slice(0, 10);
}

/** Active = marked active and the deadline (if any) is today or later. */
export function isJobActive(job: Job, today = todayBD()): boolean {
  if (!job.active) return false;
  if (job.deadline && job.deadline < today) return false;
  return true;
}

export const activeJobs = () => jobs.filter((j) => isJobActive(j));
export const activeServices = () => services.filter((s) => s.active);
export const activeCountries = () => countries.filter((c) => c.active);
export const countryBySlug = (slug: string) => countries.find((c) => c.slug === slug);
/** True when a job is for this country (its own country or one of a general circular's countries). */
export const jobInCountry = (job: Job, slug: string) => job.country === slug || !!job.countries?.includes(slug);

const bnDigits = "০১২৩৪৫৬৭৮৯";
export function num(n: number | string, locale: string): string {
  const s = String(n);
  return locale === "bn" ? s.replace(/\d/g, (d) => bnDigits[+d]) : s;
}

const dateLocales: Record<string, string> = { bn: "bn-BD", en: "en-GB", ar: "ar-u-ca-gregory-nu-latn", ms: "ms-MY" };

export function formatDate(iso: string | undefined, locale: string): string {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  return new Intl.DateTimeFormat(dateLocales[locale] ?? "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function salaryText(job: Job, locale: string): string {
  if (!job.salary) return "";
  const s = num(job.salary, locale);
  return job.currency ? `${s} ${job.currency}` : s;
}

export function waLink(text?: string): string {
  return `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export function absoluteUrl(path: string): string {
  return site.siteUrl.replace(/\/$/, "") + path;
}

export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}
