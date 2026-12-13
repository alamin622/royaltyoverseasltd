import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/ui/container";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { CtaBand } from "@/components/cta-band";
import { faqs } from "@/data/faqs";
import { tl } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";
import { setup } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  return pageMeta({ locale, path: "/faq/", title: t("pages.faqTitle"), description: t("pages.faqText") });
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: tl(f.q, locale), acceptedAnswer: { "@type": "Answer", text: tl(f.a, locale) } })),
  };
  return (
    <>
      <JsonLd data={schema} />
      <PageHero title={t("pages.faqTitle")} text={t("pages.faqText")} homeLabel={t("common.home")} crumbs={[{ label: t("nav.faq") }]} />
      <Section className="pt-12 sm:pt-16 lg:pt-20">
        <Container className="max-w-4xl"><FaqList faqs={faqs} withFilters /></Container>
      </Section>
      <CtaBand />
    </>
  );
}
