import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/ui/container";
import { ProcessTimeline } from "@/components/process-timeline";
import { FaqList } from "@/components/faq-list";
import { SectionHeading } from "@/components/section-heading";
import { CtaBand } from "@/components/cta-band";
import { faqs } from "@/data/faqs";
import { pageMeta } from "@/lib/seo";
import { setup } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  return pageMeta({ locale, path: "/process/", title: t("pages.processTitle"), description: t("pages.processText") });
}

export default async function ProcessPage({ params }: { params: Promise<{ locale: string }> }) {
  const { t } = await setup(params);
  return (
    <>
      <PageHero title={t("pages.processTitle")} text={t("pages.processText")} homeLabel={t("common.home")} crumbs={[{ label: t("nav.process") }]} />
      <Section className="pt-12 sm:pt-16 lg:pt-20"><Container><ProcessTimeline /></Container></Section>
      <Section className="bg-surface-2/60 dark:bg-surface/40">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow={t("sections.faqEyebrow")} title={t("sections.faqTitle")} text={t("sections.faqText")} />
          <FaqList faqs={faqs.filter((f) => f.category !== "cost")} />
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
