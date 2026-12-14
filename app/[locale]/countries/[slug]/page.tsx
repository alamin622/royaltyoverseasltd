import { notFound } from "next/navigation";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/reveal";
import { JobCard } from "@/components/job-card";
import { PlaceholderArt } from "@/components/placeholder-art";
import { CtaBand } from "@/components/cta-band";
import { routing } from "@/i18n/routing";
import { activeCountries, activeJobs, tl, jobInCountry } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";
import { setup } from "@/lib/page";

export const dynamicParams = false;
export function generateStaticParams() {
  return routing.locales.flatMap((locale) => activeCountries().map((c) => ({ locale, slug: c.slug })));
}
type P = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const { locale } = await setup(params);
  const c = activeCountries().find((x) => x.slug === slug);
  if (!c) return {};
  return pageMeta({ locale, path: `/countries/${slug}/`, title: tl(c.name, locale), description: tl(c.description, locale) });
}

export default async function CountryPage({ params }: P) {
  const { slug } = await params;
  const { locale, t } = await setup(params);
  const c = activeCountries().find((x) => x.slug === slug);
  if (!c) notFound();
  const jobs = activeJobs().filter((j) => jobInCountry(j, c.slug));
  return (
    <>
      <PageHero title={tl(c.name, locale)} text={tl(c.description, locale)} homeLabel={t("common.home")} crumbs={[{ href: "/countries", label: t("nav.countries") }, { label: tl(c.name, locale) }]}>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Image src={`/images/flags/${c.code}.svg`} alt="" width={54} height={36} className="rounded-md ring-2 ring-white/30" />
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur"><MapPin className="size-4 text-gold" />{t("pages.capital")}: {tl(c.capital, locale)}</span>
        </div>
      </PageHero>
      <Section className="pt-12 sm:pt-16 lg:pt-20">
        <Container>
          <Reveal><PlaceholderArt variant="desert" tag={t("common.sample")} className="mb-14 aspect-[16/9] rounded-[32px] shadow-lift sm:aspect-[21/8]" /></Reveal>
          <h2 className="mb-8 font-display text-3xl font-bold text-fg">{t("pages.countryJobs")}</h2>
          {jobs.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{jobs.map((j) => <JobCard key={j.slug} job={j} />)}</div>
          ) : (
            <p className="rounded-3xl border border-dashed border-border p-10 text-center text-muted">{t("jobs.noneText")}</p>
          )}
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
