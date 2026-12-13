import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/ui/container";
import { pageMeta } from "@/lib/seo";
import { setup } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  return pageMeta({ locale, path: "/privacy/", title: t("pages.privacyTitle") });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { t } = await setup(params);
  const items = t.raw("legal.privacy") as string[];
  return (
    <>
      <PageHero title={t("pages.privacyTitle")} homeLabel={t("common.home")} crumbs={[{ label: t("pages.privacyTitle") }]} />
      <Section className="pt-12 sm:pt-16 lg:pt-20">
        <Container className="max-w-3xl">
          <ol className="space-y-4">
            {items.map((p, i) => (
              <li key={i} className="flex gap-4 rounded-3xl border border-border bg-surface p-6 text-fg/85 shadow-soft">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-orange/15 font-display font-bold text-orange-600 dark:text-orange">{i + 1}</span>
                <p className="leading-relaxed">{p}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>
    </>
  );
}
