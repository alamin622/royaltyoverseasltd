import Image from "next/image";
import { Quote, Target, ShieldCheck, MapPin, Phone, Mail } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/reveal";
import { LicenseCard } from "@/components/license-card";
import { SectionHeading } from "@/components/section-heading";
import { ProcessTimeline } from "@/components/process-timeline";
import { StatsStrip } from "@/components/stats-strip";
import { Spotlight } from "@/components/spotlight";
import { PlaceholderArt } from "@/components/placeholder-art";
import { CtaBand } from "@/components/cta-band";
import { site } from "@/data/site";
import { tl } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";
import { setup } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  return pageMeta({ locale, path: "/about/", title: t("pages.aboutTitle"), description: t("pages.aboutText") });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  const sample = t("common.sample");
  return (
    <>
      <PageHero title={t("pages.aboutTitle")} text={t("pages.aboutText")} homeLabel={t("common.home")} crumbs={[{ label: t("nav.about") }]} />

      <Section className="pt-12 sm:pt-16 lg:pt-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-[32px] shadow-lift">
              <PlaceholderArt variant="office" tag={sample} className="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]" />
            </div>
            <div className="glass absolute -bottom-8 end-4 flex items-center gap-4 rounded-3xl bg-navy-900/80 p-5 text-white shadow-2xl sm:-right-6">
              <Image src="/images/brand/logo-square.jpg" alt="" width={64} height={64} className="rounded-2xl" />
              <div>
                <p className="text-xs text-white/60">{tl(site.licenseLabel, locale)}</p>
                <p className="font-display text-2xl font-extrabold tracking-wide text-gold">{site.license}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm font-semibold text-orange-600 dark:text-orange">{site.name}</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,3rem)] font-bold leading-tight text-fg">{t("pages.aboutStoryTitle")}</h2>
            <p className="mt-6 text-lg leading-relaxed text-fg/80">{t("pages.aboutStory")}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Spotlight className="rounded-3xl border border-border bg-surface p-6 shadow-soft transition hover:-translate-y-1">
                <Target className="size-7 text-orange" />
                <h3 className="mt-4 font-display text-lg font-bold text-fg">{t("pages.missionTitle")}</h3>
                <p className="mt-2 text-[15px] text-muted">{t("pages.mission")}</p>
              </Spotlight>
              <Spotlight className="rounded-3xl border border-border bg-surface p-6 shadow-soft transition hover:-translate-y-1">
                <Quote className="size-7 text-orange" />
                <h3 className="mt-4 font-display text-lg font-bold text-fg">{t("pages.visionTitle")}</h3>
                <p className="mt-2 text-[15px] text-muted">“{tl(site.slogan, locale)}” · “{tl(site.tagline, locale)}”</p>
              </Spotlight>
            </div>
            <ul className="mt-8 space-y-3 text-fg/85">
              <li className="flex gap-3"><MapPin className="mt-1 size-5 shrink-0 text-orange" />{tl(site.address, locale)}</li>
              <li><a href={site.phoneHref} className="flex gap-3 hover:text-orange"><Phone className="size-5 text-orange" /><span dir="ltr">{site.phone}</span></a></li>
              <li><a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:text-orange"><Mail className="size-5 shrink-0 text-orange" />{site.email}</a></li>
            </ul>
          </Reveal>
        </Container>
        {site.stats.length > 0 && <Container className="mt-20"><StatsStrip stats={site.stats} /></Container>}
      </Section>

      <Section className="bg-surface-2/60 dark:bg-surface/40">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading align="left" eyebrow={t("sections.licenseEyebrow")} title={t("sections.licenseTitle")} text={t("sections.licenseText")} />
            <Reveal className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-5 text-muted"><ShieldCheck className="size-6 shrink-0 text-wa" />{t("pages.verifyNote")}</Reveal>
          </div>
          <Reveal x={30} y={0}><LicenseCard title={t("pages.rlTitle")} issuer={t("pages.rlIssuer")} verify={t("pages.verify")} licenseLabel={tl(site.licenseLabel, locale)} /></Reveal>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading eyebrow={t("sections.processEyebrow")} title={t("sections.processTitle")} text={t("sections.processText")} />
          <ProcessTimeline />
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
