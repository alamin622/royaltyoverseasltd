import { notFound } from "next/navigation";
import { CheckCircle2, FileText } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/reveal";
import { Icon } from "@/components/icon";
import { ApplyForm } from "@/components/apply-form";
import { ServiceCard } from "@/components/service-card";
import { routing } from "@/i18n/routing";
import { activeServices, tl, num } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";
import { setup } from "@/lib/page";

export const dynamicParams = false;
export function generateStaticParams() {
  return routing.locales.flatMap((locale) => activeServices().map((s) => ({ locale, slug: s.slug })));
}
type P = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const { locale } = await setup(params);
  const s = activeServices().find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({ locale, path: `/services/${slug}/`, title: tl(s.title, locale), description: tl(s.short, locale) });
}

export default async function ServicePage({ params }: P) {
  const { slug } = await params;
  const { locale, t } = await setup(params);
  const all = activeServices();
  const s = all.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = all.filter((x) => x.slug !== slug);

  return (
    <>
      <PageHero title={tl(s.title, locale)} text={tl(s.short, locale)} homeLabel={t("common.home")} crumbs={[{ href: "/services", label: t("nav.services") }, { label: tl(s.title, locale) }]} />
      <Section className="pt-12 sm:pt-16 lg:pt-20">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="space-y-10">
            <Reveal>
              <span className="grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-navy-800 to-royal text-white shadow-lg"><Icon name={s.icon} className="size-7" /></span>
              <p className="mt-8 text-lg leading-relaxed text-fg/85 sm:text-xl">{tl(s.body, locale)}</p>
            </Reveal>
            {s.steps?.length ? (
              <Reveal>
                <h2 className="font-display text-2xl font-bold text-fg">{t("pages.serviceSteps")}</h2>
                <ol className="mt-6 space-y-3">
                  {s.steps.map((st, i) => (
                    <li key={st.en} className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-orange/40">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-orange/15 font-display font-bold text-orange-600 transition group-hover:bg-orange group-hover:text-navy-900 dark:text-orange">{num(i + 1, locale)}</span>
                      <span className="font-medium text-fg">{tl(st, locale)}</span>
                    </li>
                  ))}
                </ol>
              </Reveal>
            ) : null}
            {s.documents?.length ? (
              <Reveal>
                <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-fg"><FileText className="size-6 text-orange" />{t("pages.serviceDocs")}</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {s.documents.map((d) => (
                    <li key={d.en} className="flex items-center gap-3 rounded-2xl bg-surface-2 p-4 text-fg"><CheckCircle2 className="size-5 shrink-0 text-wa" />{tl(d, locale)}</li>
                  ))}
                </ul>
              </Reveal>
            ) : null}
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={0.1}>
              <p className="mb-4 font-display text-xl font-bold text-fg">{t("pages.serviceAsk")}</p>
              <ApplyForm defaultService={s.slug} compact />
            </Reveal>
          </div>
        </Container>
      </Section>
      {others.length > 0 && (
        <Section className="bg-surface-2/60 pt-16 dark:bg-surface/40">
          <Container>
            <h2 className="mb-8 font-display text-3xl font-bold text-fg">{t("pages.otherServices")}</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((o) => <ServiceCard key={o.slug} service={o} locale={locale} index={all.indexOf(o)} more={t("common.learnMore")} />)}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
