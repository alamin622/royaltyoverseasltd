import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/ui/container";
import { Stagger, StaggerItem, Reveal } from "@/components/reveal";
import { Spotlight } from "@/components/spotlight";
import { MapEmbed, mapLink } from "@/components/map-embed";
import { ApplyForm } from "@/components/apply-form";
import { BrandIcon, SocialLinks } from "@/components/social-links";
import { site } from "@/data/site";
import { tl, waLink } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";
import { setup } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  return pageMeta({ locale, path: "/contact/", title: t("pages.contactTitle"), description: t("pages.contactText") });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  const cards = [
    { icon: <Phone className="size-6" />, label: t("common.call"), value: `${site.phone}\n${site.phone2}`, href: site.phoneHref, cls: "bg-orange/15 text-orange-600 dark:text-orange" },
    { icon: <BrandIcon name="whatsapp" className="size-6" />, label: t("common.whatsapp"), value: site.phone, href: waLink(t("form.msgHello")), cls: "bg-wa/15 text-wa" },
    { icon: <BrandIcon name="messenger" className="size-6" />, label: t("common.messenger"), value: "Royalty Overseas Ltd. RL-2827", href: site.social.messenger, cls: "bg-[#0084ff]/15 text-[#0084ff]" },
    { icon: <Mail className="size-6" />, label: t("common.email"), value: site.email, href: `mailto:${site.email}`, cls: "bg-royal/15 text-royal dark:text-[#8fb3ff]" },
  ];
  return (
    <>
      <PageHero title={t("pages.contactTitle")} text={t("pages.contactText")} homeLabel={t("common.home")} crumbs={[{ label: t("nav.contact") }]} />
      <Section className="pt-12 sm:pt-16 lg:pt-20">
        <Container>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c) => (
              <StaggerItem key={c.label} className="h-full">
                <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block h-full">
                  <Spotlight className="h-full rounded-3xl border border-border bg-surface p-6 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-orange/40 hover:shadow-lift">
                    <div className="flex items-start justify-between">
                      <span className={`grid size-14 place-items-center rounded-2xl transition-transform duration-500 group-hover/spot:scale-110 ${c.cls}`}>{c.icon}</span>
                      <ArrowUpRight className="rtl-flip size-5 text-muted transition group-hover/spot:-translate-y-0.5 group-hover/spot:translate-x-0.5 group-hover/spot:text-orange" />
                    </div>
                    <p className="mt-6 text-sm text-muted">{c.label}</p>
                    <p className="mt-1 whitespace-pre-line break-words font-display text-lg font-bold text-fg"><bdi dir="ltr">{c.value}</bdi></p>
                  </Spotlight>
                </a>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
            <Reveal className="flex flex-col justify-between gap-6 rounded-[28px] bg-hero p-7 text-white shadow-lift sm:p-9">
              <div>
                <span className="grid size-14 place-items-center rounded-2xl bg-white/10 text-gold"><MapPin className="size-7" /></span>
                <h2 className="mt-6 font-display text-2xl font-bold">{t("pages.visitUs")}</h2>
                <p className="mt-3 leading-relaxed text-white/75">{tl(site.address, locale)}</p>
                {site.hours && <p className="mt-4 flex items-center gap-2 text-white/75"><Clock className="size-4 text-gold" />{tl(site.hours, locale)}</p>}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a href={mapLink} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 font-semibold text-navy-900 transition hover:bg-gold-300">{t("common.openMap")}<ArrowUpRight className="rtl-flip size-4" /></a>
                <SocialLinks tone="light" />
              </div>
            </Reveal>
            <Reveal delay={0.1}><MapEmbed title={t("pages.visitUs")} className="h-80 lg:h-full lg:min-h-[420px]" /></Reveal>
          </div>

          <div className="mx-auto mt-20 max-w-3xl">
            <Reveal><ApplyForm /></Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
