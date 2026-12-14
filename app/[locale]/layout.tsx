import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import "@fontsource/sora/600.css";
import "@fontsource/sora/700.css";
import "@fontsource/sora/800.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/hind-siliguri/400.css";
import "@fontsource/hind-siliguri/500.css";
import "@fontsource/hind-siliguri/600.css";
import "@fontsource/hind-siliguri/700.css";
import "@fontsource/cairo/400.css";
import "@fontsource/cairo/600.css";
import "@fontsource/cairo/700.css";
import { routing, localeInfo } from "@/i18n/routing";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { JsonLd } from "@/components/json-ld";
import { themeScript } from "@/components/theme";
import { site } from "@/data/site";
import { absoluteUrl, tl } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#06143d" },
    { media: "(prefers-color-scheme: dark)", color: "#040b22" },
  ],
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(site.siteUrl),
    title: { default: t("title"), template: `%s | ${site.shortName} ${site.license}` },
    description: t("description"),
    icons: { icon: "/icon.png", apple: "/apple-touch-icon.png" },
    ...(process.env.PREVIEW ? { robots: { index: false, follow: false } } : {}),
    ...pageMeta({ locale, path: "/", description: t("description") }),
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations({ locale });

  const org = {
    "@context": "https://schema.org",
    "@type": "EmploymentAgency",
    name: site.name,
    alternateName: [site.shortName, `${site.shortName} ${site.license}`],
    url: absoluteUrl(`/${locale}/`),
    logo: absoluteUrl("/images/brand/logo-square.jpg"),
    telephone: site.phone.replace(/[\s-]/g, ""),
    email: site.email,
    slogan: tl(site.slogan, "en"),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shotabdhi Center, 192 Inner Circular Road, 14th Floor, Room No-E, Fakirapool",
      addressLocality: "Motijheel, Dhaka",
      postalCode: "1000",
      addressCountry: "BD",
    },
    sameAs: [site.social.facebook, site.social.instagram, site.social.youtube],
  };

  return (
    <html lang={locale} dir={localeInfo[locale].dir} className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd data={org} />
      </head>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header themeLabels={{ light: t("common.lightMode"), dark: t("common.darkMode") }} />
          <main id="main">{children}</main>
          <Footer />
          <FloatingWhatsApp
            labels={{
              whatsapp: t("common.whatsapp"),
              messenger: t("common.messenger"),
              call: t("common.call"),
              close: t("nav.close"),
              top: t("common.backToTop"),
              hello: t("form.msgHello"),
            }}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
