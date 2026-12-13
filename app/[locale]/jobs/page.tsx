import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/ui/container";
import { JobsExplorer } from "@/components/jobs-explorer";
import { jobs } from "@/data/jobs";
import { pageMeta } from "@/lib/seo";
import { setup } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  return pageMeta({ locale, path: "/jobs/", title: t("pages.jobsTitle"), description: t("pages.jobsText") });
}

export default async function JobsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { t } = await setup(params);
  return (
    <>
      <PageHero title={t("pages.jobsTitle")} text={t("pages.jobsText")} homeLabel={t("common.home")} crumbs={[{ label: t("nav.jobs") }]} />
      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <Container>
          <JobsExplorer jobs={jobs} />
        </Container>
      </Section>
    </>
  );
}
