import type { MetadataRoute } from "next";
import { routing, localeInfo } from "@/i18n/routing";
import { activeCountries, activeJobs, activeServices, absoluteUrl } from "@/lib/utils";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/about/", "/services/", "/jobs/", "/countries/", "/process/", "/gallery/", "/videos/", "/certificates/", "/apply/", "/contact/", "/faq/", "/privacy/", "/terms/",
    ...activeServices().map((s) => `/services/${s.slug}/`),
    ...activeJobs().map((j) => `/jobs/${j.slug}/`), // expired jobs are left out
    ...activeCountries().map((c) => `/countries/${c.slug}/`),
  ];
  const now = new Date();
  return paths.flatMap((p) =>
    routing.locales.map((l) => ({
      url: absoluteUrl(`/${l}${p}`),
      lastModified: now,
      changeFrequency: p.startsWith("/jobs") ? ("daily" as const) : ("weekly" as const),
      priority: p === "/" ? 1 : p.startsWith("/jobs") ? 0.9 : 0.7,
      alternates: { languages: Object.fromEntries(routing.locales.map((x) => [localeInfo[x].hreflang, absoluteUrl(`/${x}${p}`)])) },
    })),
  );
}
