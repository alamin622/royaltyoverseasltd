import { FileDown, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/reveal";
import { LicenseCard } from "@/components/license-card";
import { CertificateGrid } from "@/components/certificate-grid";
import { PlaceholderArt } from "@/components/placeholder-art";
import { CtaBand } from "@/components/cta-band";
import { certificates } from "@/data/certificates";
import { site } from "@/data/site";
import { tl } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";
import { setup } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  return pageMeta({ locale, path: "/certificates/", title: t("pages.certTitle"), description: t("pages.certText") });
}

export default async function CertificatesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  return (
    <>
      <PageHero title={t("pages.certTitle")} text={t("pages.certText")} homeLabel={t("common.home")} crumbs={[{ label: t("nav.certificates") }]} />
      <Section className="pt-12 sm:pt-16 lg:pt-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal><LicenseCard title={t("pages.rlTitle")} issuer={t("pages.rlIssuer")} verify={t("pages.verify")} licenseLabel={tl(site.licenseLabel, locale)} /></Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-[clamp(1.9rem,4vw,2.8rem)] font-bold leading-tight text-fg">{t("sections.licenseTitle")}</h2>
            <p className="mt-5 text-lg text-muted">{t("sections.licenseText")}</p>
            <div className="mt-8 flex gap-4 rounded-3xl border border-wa/30 bg-wa/[0.06] p-5">
              <ShieldCheck className="size-7 shrink-0 text-wa" />
              <p className="text-fg/85">{t("pages.verifyNote")}</p>
            </div>
          </Reveal>
        </Container>
      </Section>
      <Section className="bg-surface-2/60 dark:bg-surface/40">
        <Container>
          {certificates.length ? (
            <CertificateGrid items={certificates} labels={{ validTill: t("pages.validTill"), download: t("pages.download") }} />
          ) : (
            <div className="grid items-center gap-8 rounded-[32px] border border-border bg-surface p-5 shadow-soft sm:p-8 md:grid-cols-[0.8fr_1.2fr]">
              <div className="gold-frame rounded-3xl p-[2px]">
                <div className="relative overflow-hidden rounded-[22px]">
                  <PlaceholderArt variant="office" tag={t("common.sample")} className="aspect-[3/4]" />
                  <div className="absolute inset-0 grid place-items-center bg-navy-950/40">
                    <span className="grid size-20 place-items-center rounded-full border-2 border-gold/70 bg-navy-900/70 text-gold backdrop-blur"><FileDown className="size-9" /></span>
                  </div>
                </div>
              </div>
              <div className="p-2 sm:p-4">
                <p className="text-sm font-semibold text-orange-600 dark:text-orange">{t("common.comingSoon")}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-fg">{t("pages.certTitle")}</h3>
                <p className="mt-4 text-muted">{t("pages.certEmpty")}</p>
                <p className="mt-6 text-sm text-fg/80">{tl(site.address, locale)}</p>
              </div>
            </div>
          )}
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
