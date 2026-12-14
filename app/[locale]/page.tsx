import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, ShieldCheck, Building2, ListChecks, MessagesSquare, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Hero } from "@/components/sections/hero";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { JobCard } from "@/components/job-card";
import { ServiceCard } from "@/components/service-card";
import { CountryCard } from "@/components/country-card";
import { ProcessTimeline } from "@/components/process-timeline";
import { LicenseCard } from "@/components/license-card";
import { GalleryGrid } from "@/components/gallery-grid";
import { VideoGallery } from "@/components/video-gallery";
import { FaqList } from "@/components/faq-list";
import { ApplyForm } from "@/components/apply-form";
import { StatsStrip } from "@/components/stats-strip";
import { Spotlight } from "@/components/spotlight";
import { PlaceholderArt } from "@/components/placeholder-art";
import { Stars } from "@/components/sections/stars";
import { BrandIcon } from "@/components/social-links";
import { site } from "@/data/site";
import { gallery } from "@/data/gallery";
import { videos } from "@/data/videos";
import { faqs } from "@/data/faqs";
import { testimonials } from "@/data/testimonials";
import { activeCountries, activeJobs, activeServices, countryBySlug, jobInCountry, num, tl, waLink } from "@/lib/utils";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  const jobs = activeJobs();
  const featured = jobs.find((j) => j.featured) ?? jobs[0];
  const featuredCountry = featured ? countryBySlug(featured.country) : undefined;
  const services = activeServices();
  const countries = activeCountries();
  const sample = t("common.sample");

  const trust = [
    { icon: ShieldCheck, title: t("trust.licenseTitle"), value: site.license, accent: true },
    { icon: MapPin, title: t("trust.officeTitle"), value: t("trust.officeValue") },
    { icon: Building2, title: t("trust.destTitle"), value: t("trust.countriesCount", { count: num(countries.length, locale) }) },
    { icon: ListChecks, title: t("trust.jobsTitle"), value: t("trust.jobsCount", { count: num(jobs.length, locale) }) },
  ];
  const why = [
    { icon: ShieldCheck, t: t("why.w1t"), d: t("why.w1d") },
    { icon: Building2, t: t("why.w2t"), d: t("why.w2d") },
    { icon: ListChecks, t: t("why.w3t"), d: t("why.w3d") },
    { icon: MessagesSquare, t: t("why.w4t"), d: t("why.w4d") },
  ];

  return (
    <>
      <Hero job={featured} countryName={featuredCountry ? tl(featuredCountry.name, locale) : undefined} countryCode={featuredCountry?.code} />

      {/* Trust strip */}
      <div id="next" className="relative z-10 -mt-6 sm:-mt-10">
        <Container>
          <Stagger className="grid grid-cols-2 gap-3 rounded-[28px] border border-border bg-surface p-3 shadow-lift sm:gap-4 sm:p-4 lg:grid-cols-4">
            {trust.map((x) => (
              <StaggerItem key={x.title}>
                <div className="group flex h-full items-center gap-3 rounded-2xl p-3 transition-colors hover:bg-surface-2 sm:gap-4 sm:p-4">
                  <span className={`grid size-11 shrink-0 place-items-center rounded-xl transition-transform duration-500 group-hover:scale-110 sm:size-12 ${x.accent ? "bg-gold/15 text-[#a8771f] dark:text-gold" : "bg-royal/10 text-royal dark:bg-white/10 dark:text-white"}`}>
                    <x.icon className="size-5 sm:size-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted sm:text-sm">{x.title}</p>
                    <p className="font-display text-[15px] font-bold leading-snug text-fg sm:text-lg">{x.value}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          {site.stats.length > 0 && <div className="mt-6"><StatsStrip stats={site.stats} /></div>}
        </Container>
      </div>

      {/* Jobs */}
      <Section>
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading align="left" className="!mb-0" eyebrow={t("sections.jobsEyebrow")} title={t("sections.jobsTitle")} text={t("sections.jobsText")} />
            <Reveal><Button asChild variant="outline" className="group"><Link href="/jobs">{t("common.viewAll")}<ArrowRight className="rtl-flip transition-transform group-hover:translate-x-1" /></Link></Button></Reveal>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-stretch">
            {featured && (
              <Reveal className="h-full"><JobCard job={featured} /></Reveal>
            )}
            <Reveal delay={0.15} className="h-full">
              <Spotlight className="relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] bg-navy-900 p-7 text-white shadow-lift sm:p-10" color="232 196 106">
                <Stars count={30} className="absolute inset-0 -z-10" />
                <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-72 rounded-full bg-royal/40 blur-3xl" />
                <div>
                  <p className="text-sm font-semibold text-gold">{t("jobs.contactForJob")}</p>
                  <h3 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">{t("sections.ctaTitle")}</h3>
                  <p className="mt-4 max-w-md text-white/70">{t("sections.ctaText")}</p>
                </div>
                <ul className="my-8 space-y-3">
                  {[t("pages.applySide1"), t("pages.applySide2"), t("hero.trust1")].map((s) => (
                    <li key={s} className="flex items-center gap-3 text-white/85"><span className="grid size-7 place-items-center rounded-full bg-wa/20 text-wa"><ShieldCheck className="size-4" /></span>{s}</li>
                  ))}
                </ul>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg"><Link href="/apply">{t("common.applyNow")}<ArrowRight className="rtl-flip" /></Link></Button>
                  <Button asChild size="lg" variant="ghostLight"><a href={waLink(t("form.msgHello"))} target="_blank" rel="noopener noreferrer"><BrandIcon name="whatsapp" className="text-wa" />{t("common.whatsapp")}</a></Button>
                </div>
              </Spotlight>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Services */}
      <Section className="bg-surface-2/60 dark:bg-surface/40">
        <Container>
          <SectionHeading eyebrow={t("sections.servicesEyebrow")} title={t("sections.servicesTitle")} text={t("sections.servicesText")} />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <StaggerItem key={s.slug} className="h-full"><ServiceCard service={s} locale={locale} index={i} more={t("common.learnMore")} /></StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Countries */}
      <Section>
        <Container>
          <SectionHeading eyebrow={t("sections.countriesEyebrow")} title={t("sections.countriesTitle")} text={t("sections.countriesText")} />
          <div className={countries.length === 1 ? "" : "grid gap-5 sm:grid-cols-2 lg:grid-cols-4"}>
            {countries.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.08}>
                <CountryCard country={c} locale={locale} wide={countries.length === 1} jobsLabel={t("trust.jobsCount", { count: num(jobs.filter((j) => jobInCountry(j, c.slug)).length, locale) })} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Process */}
      <Section className="bg-surface-2/60 dark:bg-surface/40">
        <Container>
          <SectionHeading eyebrow={t("sections.processEyebrow")} title={t("sections.processTitle")} text={t("sections.processText")} />
          <ProcessTimeline />
        </Container>
      </Section>

      {/* Why + license */}
      <Section className="overflow-hidden">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading align="left" eyebrow={t("sections.whyEyebrow")} title={t("sections.whyTitle")} text={t("sections.whyText")} />
              <Stagger className="grid gap-4 sm:grid-cols-2">
                {why.map((w) => (
                  <StaggerItem key={w.t} className="h-full">
                    <Spotlight className="h-full rounded-3xl border border-border bg-surface p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-orange/40 hover:shadow-lift">
                      <span className="grid size-12 place-items-center rounded-2xl bg-orange/10 text-orange-600 transition-all duration-500 group-hover/spot:bg-orange group-hover/spot:text-navy-900 dark:text-orange"><w.icon className="size-6" /></span>
                      <h3 className="mt-5 font-display text-lg font-bold text-fg">{w.t}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-muted">{w.d}</p>
                    </Spotlight>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
            <Reveal x={30} y={0} className="relative">
              <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-gradient-to-tr from-gold/20 via-royal/10 to-transparent blur-3xl" />
              <p className="mb-5 text-center text-sm font-semibold text-muted">{t("sections.licenseEyebrow")}</p>
              <LicenseCard title={t("pages.rlTitle")} issuer={t("pages.rlIssuer")} verify={t("pages.verify")} licenseLabel={tl(site.licenseLabel, locale)} />
              <p className="mx-auto mt-5 max-w-md text-center text-sm text-muted">{t("pages.verifyNote")}</p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Gallery preview */}
      <Section className="bg-surface-2/60 dark:bg-surface/40">
        <Container>
          <SectionHeading eyebrow={t("sections.galleryEyebrow")} title={t("sections.galleryTitle")} text={t("sections.galleryText")} />
          {gallery.length > 0 ? (
            <GalleryGrid items={gallery} limit={8} filters={false} />
          ) : (
            <Stagger className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 lg:grid-cols-4">
              {(["plane", "office", "city", "globe", "desert"] as const).map((v, i) => (
                <StaggerItem key={v} className={i === 0 ? "col-span-2 row-span-2" : ""}>
                  <PlaceholderArt variant={v} tag={sample} className="size-full rounded-3xl transition-transform duration-700 hover:scale-[1.02]" />
                </StaggerItem>
              ))}
            </Stagger>
          )}
          <Reveal className="mt-10 text-center">
            <Button asChild variant="outline" className="group"><Link href="/gallery">{t("common.viewAll")}<ArrowRight className="rtl-flip transition-transform group-hover:translate-x-1" /></Link></Button>
          </Reveal>
        </Container>
      </Section>

      {/* Video preview */}
      <Section>
        <Container>
          <SectionHeading eyebrow={t("sections.videosEyebrow")} title={t("sections.videosTitle")} text={t("sections.videosText")} />
          {videos.length > 0 ? (
            <VideoGallery videos={videos} limit={3} />
          ) : (
            <Reveal>
              <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden rounded-[32px] shadow-lift">
                <PlaceholderArt variant="night" tag={sample} className="aspect-[4/3] w-full transition-transform duration-[1.2s] group-hover:scale-105 sm:aspect-[21/9]" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center text-white">
                  <span className="relative grid size-20 place-items-center rounded-full bg-[#ff0033] shadow-2xl transition-transform duration-500 group-hover:scale-110">
                    <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#ff0033]" />
                    <BrandIcon name="youtube" className="relative size-9" />
                  </span>
                  <p className="max-w-lg text-base text-white/85 sm:text-lg">{t("pages.videosEmpty")}</p>
                  <span className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-navy-900">{t("pages.subscribe")}<ArrowRight className="rtl-flip size-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </a>
            </Reveal>
          )}
        </Container>
      </Section>

      {/* Testimonials — only real ones */}
      {testimonials.length > 0 && (
        <Section className="bg-surface-2/60 dark:bg-surface/40">
          <Container>
            <SectionHeading eyebrow={t("sections.testimonialsEyebrow")} title={t("sections.testimonialsTitle")} />
            <div className="grid gap-5 md:grid-cols-3">
              {testimonials.map((x) => (
                <Reveal key={x.name}>
                  <figure className="h-full rounded-3xl border border-border bg-surface p-6 shadow-soft">
                    <blockquote className="text-fg">“{tl(x.quote, locale)}”</blockquote>
                    <figcaption className="mt-4 text-sm text-muted">{x.name} · {tl(x.role, locale)}, {tl(x.country, locale)}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* FAQ */}
      <Section className="bg-surface-2/60 dark:bg-surface/40">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading align="left" eyebrow={t("sections.faqEyebrow")} title={t("sections.faqTitle")} text={t("sections.faqText")} />
            <Reveal className="flex flex-wrap gap-3">
              <Button asChild variant="whatsapp"><a href={waLink(t("form.msgHello"))} target="_blank" rel="noopener noreferrer"><BrandIcon name="whatsapp" />{t("common.whatsapp")}</a></Button>
              <Button asChild variant="outline"><Link href="/faq">{t("common.viewAll")}</Link></Button>
            </Reveal>
          </div>
          <Reveal><FaqList faqs={faqs.slice(0, 5)} /></Reveal>
        </Container>
      </Section>

      {/* CTA + form */}
      <section id="apply" className="relative isolate overflow-hidden bg-hero py-20 text-white sm:py-28">
        <Stars count={50} className="absolute inset-0 -z-10" />
        <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-50" />
        <Container className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <SectionHeading light align="left" eyebrow={t("sections.ctaEyebrow")} title={t("sections.ctaTitle")} text={t("sections.ctaText")} />
            <Reveal className="space-y-3">
              {[
                { icon: <BrandIcon name="whatsapp" className="size-5" />, label: t("common.whatsapp"), value: site.phone, href: waLink(t("form.msgHello")) },
                { icon: <BrandIcon name="messenger" className="size-5" />, label: t("common.messenger"), value: "Royalty Overseas Ltd. RL-2827", href: site.social.messenger },
                { icon: <ShieldCheck className="size-5" />, label: t("common.license"), value: site.license },
              ].map((c) => {
                const inner = (
                  <>
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-gold transition-colors group-hover:bg-gold group-hover:text-navy-900">{c.icon}</span>
                    <span className="min-w-0"><span className="block text-sm text-white/60">{c.label}</span><bdi dir="ltr" className="block truncate font-display text-lg font-semibold">{c.value}</bdi></span>
                  </>
                );
                return c.href ? (
                  <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" className="glass group flex items-center gap-4 rounded-3xl p-4 transition-transform hover:-translate-y-0.5">{inner}</a>
                ) : (
                  <div key={c.label} className="glass group flex items-center gap-4 rounded-3xl p-4">{inner}</div>
                );
              })}
            </Reveal>
          </div>
          <Reveal delay={0.1} className="text-fg"><ApplyForm /></Reveal>
        </Container>
      </section>
    </>
  );
}
