import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/ui/container";
import { VideoGallery } from "@/components/video-gallery";
import { EmptyState } from "@/components/empty-state";
import { BrandIcon } from "@/components/social-links";
import { videos } from "@/data/videos";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { setup } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  return pageMeta({ locale, path: "/videos/", title: t("pages.videosTitle"), description: t("pages.videosText") });
}

export default async function VideosPage({ params }: { params: Promise<{ locale: string }> }) {
  const { t } = await setup(params);
  const subscribe = (
    <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#ff0033] px-6 font-semibold text-white transition hover:-translate-y-0.5">
      <BrandIcon name="youtube" className="size-5" />{t("pages.subscribe")}<ArrowRight className="rtl-flip size-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
  return (
    <>
      <PageHero title={t("pages.videosTitle")} text={t("pages.videosText")} homeLabel={t("common.home")} crumbs={[{ label: t("nav.gallery") }, { label: t("nav.videos") }]} />
      <Section className="pt-12 sm:pt-16 lg:pt-20">
        <Container>
          {videos.length ? (
            <>
              <VideoGallery videos={videos} />
              <div className="mt-12 text-center">{subscribe}</div>
            </>
          ) : (
            <EmptyState title={t("common.comingSoon")} text={t("pages.videosEmpty")} tag={t("common.sample")} variants={["night", "globe", "desert"]} action={subscribe} />
          )}
        </Container>
      </Section>
    </>
  );
}
