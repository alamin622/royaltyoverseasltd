import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";

export const localeParams = () => routing.locales.map((locale) => ({ locale }));

/** Common setup for every page: static rendering + translations. */
export async function setup(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  return { locale, t };
}
