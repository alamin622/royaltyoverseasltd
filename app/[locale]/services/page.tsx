import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/ui/container";
import { Stagger, StaggerItem } from "@/components/reveal";
import { ServiceCard } from "@/components/service-card";
import { SectionHeading } from "@/components/section-heading";
import { ProcessTimeline } from "@/components/process-timeline";
import { CtaBand } from "@/components/cta-band";
import { activeServices } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";
import { setup } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  return pageMeta({ locale, path: "/services/", title: t("pages.servicesTitle"), description: t("pages.servicesText") });
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  return (
    <>
      <PageHero title={t("pages.servicesTitle")} text={t("pages.servicesText")} homeLabel={t("common.home")} crumbs={[{ label: t("nav.services") }]} />
      <Section className="pt-12 sm:pt-16 lg:pt-20">
        <Container>
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {activeServices().map((s, i) => (
              <StaggerItem key={s.slug} className="h-full"><ServiceCard service={s} locale={locale} index={i} more={t("common.learnMore")} /></StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>
      <Section className="bg-surface-2/60 dark:bg-surface/40">
        <Container>
          <SectionHeading eyebrow={t("sections.processEyebrow")} title={t("sections.processTitle")} text={t("sections.processText")} />
          <ProcessTimeline />
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
