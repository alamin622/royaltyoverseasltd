import type { Metadata } from "next";
import { routing, localeInfo, type Locale } from "@/i18n/routing";
import { site } from "@/data/site";
import { absoluteUrl } from "./utils";

/** Path without locale, e.g. "/jobs/". Builds canonical + hreflang alternates. */
export function pageMeta({ locale, path, title, description }: { locale: string; path: string; title?: string; description?: string }): Metadata {
  const p = path.endsWith("/") ? path : path + "/";
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[localeInfo[l].hreflang] = absoluteUrl(`/${l}${p}`);
  languages["x-default"] = absoluteUrl(`/${routing.defaultLocale}${p}`);
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(`/${locale}${p}`), languages },
    openGraph: {
      title: title ? `${title} | ${site.shortName}` : undefined,
      description,
      url: absoluteUrl(`/${locale}${p}`),
      siteName: site.name,
      locale: localeInfo[locale as Locale]?.og ?? "en_US",
      type: "website",
      images: [{ url: absoluteUrl("/images/brand/og.jpg"), width: 1200, height: 630, alt: site.name }],
    },
  };
}
