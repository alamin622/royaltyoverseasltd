import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "bn", "ar", "ms"],
  defaultLocale: "en",
  localePrefix: "always",
});

/** hreflang / Open Graph codes and display names per locale. */
export const localeInfo = {
  en: { name: "English", short: "EN", hreflang: "en", og: "en_US", dir: "ltr" },
  bn: { name: "বাংলা", short: "বাং", hreflang: "bn-BD", og: "bn_BD", dir: "ltr" },
  ar: { name: "العربية", short: "ع", hreflang: "ar", og: "ar_SA", dir: "rtl" },
  ms: { name: "Bahasa Melayu", short: "MS", hreflang: "ms-MY", og: "ms_MY", dir: "ltr" },
} as const;

export type Locale = (typeof routing.locales)[number];
