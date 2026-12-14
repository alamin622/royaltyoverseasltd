import { getLocale, getTranslations } from "next-intl/server";
import { MapPin, Phone, Mail, Clock, ShieldCheck, AlertTriangle, ExternalLink } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { BrandLogo } from "./brand-logo";
import { SocialLinks } from "./social-links";
import { MapEmbed, mapLink } from "./map-embed";
import { site } from "@/data/site";
import { activeServices, tl } from "@/lib/utils";

export async function Footer() {
  const t = await getTranslations();
  const locale = await getLocale();
  const quick = ["about", "jobs", "countries", "process", "gallery", "videos", "certificates", "faq", "contact"] as const;
  const href: Record<string, string> = { about: "/about", jobs: "/jobs", countries: "/countries", process: "/process", gallery: "/gallery", videos: "/videos", certificates: "/certificates", faq: "/faq", contact: "/contact" };

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/75">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[900px] -translate-x-1/2 rounded-full bg-royal/25 blur-3xl" />
      <div className="relative mx-auto max-w-[1280px] px-4 pb-28 pt-16 sm:px-6 sm:pb-10 lg:px-8 lg:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <BrandLogo variant="white" className="h-12" />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/65">{t("footer.about")}</p>
            <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-gold/30 bg-gold/5 px-4 py-3">
              <ShieldCheck className="size-6 text-gold" />
              <div>
                <p className="text-xs text-white/55">{tl(site.licenseLabel, locale)}</p>
                <p className="font-display text-lg font-bold tracking-wide text-gold">{site.license}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-display text-base font-semibold text-white">{t("footer.quick")}</h3>
            <ul className="space-y-1">
              {quick.map((k) => (
                <li key={k}>
                  <Link href={href[k]} className="inline-flex min-h-9 items-center text-[15px] transition-colors hover:translate-x-1 hover:text-gold">
                    {t(`nav.${k}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 font-display text-base font-semibold text-white">{t("footer.services")}</h3>
            <ul className="space-y-1">
              {activeServices().map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="inline-flex min-h-9 items-center text-[15px] transition-colors hover:text-gold">
                    {tl(s.title, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 font-display text-base font-semibold text-white">{t("footer.contact")}</h3>
            <ul className="space-y-4 text-[15px]">
              <li className="flex gap-3"><MapPin className="mt-1 size-4 shrink-0 text-orange" /><span>{tl(site.address, locale)}</span></li>
              <li><a href={site.phoneHref} className="flex items-center gap-3 hover:text-gold"><Phone className="size-4 shrink-0 text-orange" /><span dir="ltr">{site.phone}</span></a></li>
              <li><a href={site.phone2Href} className="flex items-center gap-3 hover:text-gold"><Phone className="size-4 shrink-0 text-orange" /><span dir="ltr">{site.phone2}</span></a></li>
              <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all hover:text-gold"><Mail className="size-4 shrink-0 text-orange" />{site.email}</a></li>
              {site.hours && <li className="flex items-center gap-3"><Clock className="size-4 shrink-0 text-orange" />{tl(site.hours, locale)}</li>}
            </ul>
            <SocialLinks tone="light" className="mt-6" />
          </div>
        </div>

        <div className="mt-14 grid overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] lg:grid-cols-[1fr_2fr]">
          <div className="flex flex-col justify-center gap-4 p-6 sm:p-8">
            <span className="grid size-12 place-items-center rounded-2xl bg-orange/15 text-orange"><MapPin className="size-6" /></span>
            <h3 className="font-display text-xl font-semibold text-white">{t("pages.visitUs")}</h3>
            <p className="text-[15px] leading-relaxed text-white/65">{tl(site.address, locale)}</p>
            <a href={mapLink} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-fit items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-navy-900 transition hover:-translate-y-0.5 hover:bg-gold-300">
              {t("common.openMap")}<ExternalLink className="size-4" />
            </a>
          </div>
          <MapEmbed title={t("pages.visitUs")} className="h-64 rounded-none border-0 border-t border-white/10 sm:h-72 lg:h-auto lg:min-h-72 lg:border-s lg:border-t-0" />
        </div>

        <div className="mt-6 flex gap-3 rounded-2xl border border-orange/25 bg-orange/[0.06] p-4 text-sm text-white/70">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-orange" />
          <p>{t("footer.warning")}</p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row">
          <p className="text-center sm:text-start">© {new Date().getFullYear()} {site.name} · {site.license}. {t("footer.rights")}</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-gold">{t("footer.privacy")}</Link>
            <Link href="/terms" className="hover:text-gold">{t("footer.terms")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
