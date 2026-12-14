import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/reveal";
import { CountryCard } from "@/components/country-card";
import { CtaBand } from "@/components/cta-band";
import { activeCountries, activeJobs, num, jobInCountry } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";
import { setup } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  return pageMeta({ locale, path: "/countries/", title: t("pages.countriesTitle"), description: t("pages.countriesText") });
}

export default async function CountriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  const list = activeCountries();
  const jobs = activeJobs();
  return (
    <>
      <PageHero title={t("pages.countriesTitle")} text={t("pages.countriesText")} homeLabel={t("common.home")} crumbs={[{ label: t("nav.countries") }]} />
      <Section className="pt-12 sm:pt-16 lg:pt-20">
        <Container className={list.length === 1 ? "" : "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}>
          {list.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.08}>
              <CountryCard country={c} locale={locale} wide={list.length === 1} jobsLabel={t("trust.jobsCount", { count: num(jobs.filter((j) => jobInCountry(j, c.slug)).length, locale) })} />
            </Reveal>
          ))}
          <Reveal><p className="mt-8 text-center text-muted">{t("sections.countriesText")}</p></Reveal>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
