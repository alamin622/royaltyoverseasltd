import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/ui/container";
import { GalleryGrid } from "@/components/gallery-grid";
import { EmptyState } from "@/components/empty-state";
import { SocialLinks } from "@/components/social-links";
import { gallery } from "@/data/gallery";
import { pageMeta } from "@/lib/seo";
import { setup } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  return pageMeta({ locale, path: "/gallery/", title: t("pages.galleryTitle"), description: t("pages.galleryText") });
}

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { t } = await setup(params);
  return (
    <>
      <PageHero title={t("pages.galleryTitle")} text={t("pages.galleryText")} homeLabel={t("common.home")} crumbs={[{ label: t("nav.gallery") }, { label: t("nav.photos") }]} />
      <Section className="pt-12 sm:pt-16 lg:pt-20">
        <Container>
          {gallery.length ? (
            <GalleryGrid items={gallery} />
          ) : (
            <EmptyState title={t("common.comingSoon")} text={t("pages.galleryEmpty")} tag={t("common.sample")} variants={["plane", "office", "city"]} action={<SocialLinks />} />
          )}
        </Container>
      </Section>
    </>
  );
}
