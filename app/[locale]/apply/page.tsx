import { CheckCircle2, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/reveal";
import { ApplyForm } from "@/components/apply-form";
import { BrandIcon } from "@/components/social-links";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { setup } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, t } = await setup(params);
  return pageMeta({ locale, path: "/apply/", title: t("pages.applyTitle"), description: t("pages.applyText") });
}

export default async function ApplyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { t } = await setup(params);
  return (
    <>
      <PageHero title={t("pages.applyTitle")} text={t("pages.applyText")} homeLabel={t("common.home")} crumbs={[{ label: t("nav.apply") }]} />
      <Section className="pt-12 sm:pt-16 lg:pt-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <ul className="space-y-4">
              {[t("pages.applySide1"), t("pages.applySide2"), t("pages.applySide3")].map((s) => (
                <li key={s} className="flex items-center gap-4 rounded-3xl border border-border bg-surface p-5 shadow-soft">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-wa/10 text-wa"><CheckCircle2 className="size-6" /></span>
                  <span className="font-medium text-fg">{s}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-3xl bg-hero p-6 text-white shadow-lift">
              <p className="text-sm text-white/60">{t("common.phone")} / WhatsApp</p>
              <a href={site.phoneHref} className="mt-1 flex items-center gap-2 font-display text-2xl font-bold hover:text-gold"><Phone className="size-5 text-gold" /><span dir="ltr">{site.phone}</span></a>
              <a href={site.social.messenger} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-semibold hover:bg-white/20"><BrandIcon name="messenger" className="size-4" />{t("common.messenger")}</a>
            </div>
          </Reveal>
          <Reveal delay={0.1}><ApplyForm /></Reveal>
        </Container>
      </Section>
    </>
  );
}
