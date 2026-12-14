import { notFound } from "next/navigation";
import Image from "next/image";
import { AlertCircle, Banknote, BedDouble, Briefcase, Building2, Bus, CalendarCheck, CalendarDays, CheckCircle2, Clock, FileText, Sparkles, Stamp, UserRound, Users, UtensilsCrossed } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/reveal";
import { JobCard } from "@/components/job-card";
import { JsonLd } from "@/components/json-ld";
import { ApplyForm } from "@/components/apply-form";
import { PosterZoom } from "@/components/poster-zoom";
import { ShareButtons } from "@/components/share-buttons";
import { BrandIcon } from "@/components/social-links";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { jobs } from "@/data/jobs";
import { site } from "@/data/site";
import { absoluteUrl, activeJobs, countryBySlug, formatDate, isJobActive, num, salaryText, tl, waLink } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";
import { setup } from "@/lib/page";

export const dynamicParams = false;
// Every job gets a page — expired ones too, so old links keep working.
export function generateStaticParams() {
  return routing.locales.flatMap((locale) => jobs.map((j) => ({ locale, slug: j.slug })));
}

type P = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const { locale } = await setup(params);
  const job = jobs.find((j) => j.slug === slug);
  if (!job) return {};
  const country = countryBySlug(job.country);
  const title = country ? `${tl(job.title, locale)} — ${tl(country.name, locale)}` : tl(job.title, locale);
  const m = pageMeta({ locale, path: `/jobs/${slug}/`, title, description: country ? `${tl(job.company, locale)} · ${tl(country.name, locale)}` : tl(job.company, locale) });
  return isJobActive(job) ? m : { ...m, robots: { index: false } };
}

export default async function JobPage({ params }: P) {
  const { slug } = await params;
  const { locale, t } = await setup(params);
  const job = jobs.find((j) => j.slug === slug);
  if (!job) notFound();
  const country = countryBySlug(job.country);
  const active = isJobActive(job);
  const more = activeJobs().filter((j) => j.slug !== job.slug).slice(0, 3);
  const msg = `${t("form.msgHello")}\n${t("form.msgIntro")}\n${tl(job.title, locale)} — ${tl(job.company, locale)}`;

  const rows = [
    { icon: Building2, label: t("jobs.company"), value: tl(job.company, locale) },
    country && { icon: Briefcase, label: t("jobs.country"), value: tl(country.name, locale) },
    !country && many_names(job, locale) && { icon: Briefcase, label: t("jobs.country"), value: many_names(job, locale) },
    { icon: Briefcase, label: t("jobs.category"), value: tl(job.category, locale) },
    job.salary && { icon: Banknote, label: t("jobs.salary"), value: salaryText(job, locale), note: job.salaryNote && tl(job.salaryNote, locale), accent: true },
    job.visaType && { icon: Stamp, label: t("jobs.visaType"), value: tl(job.visaType, locale) },
    job.workDays && { icon: CalendarCheck, label: t("jobs.workDays"), value: tl(job.workDays, locale) },
    job.accommodation && { icon: BedDouble, label: t("jobs.accommodation"), value: tl(job.accommodation, locale) },
    job.transport && { icon: Bus, label: t("jobs.transport"), value: tl(job.transport, locale) },
    job.food && { icon: UtensilsCrossed, label: t("jobs.food"), value: tl(job.food, locale) },
    job.duty && { icon: Clock, label: t("jobs.duty"), value: tl(job.duty, locale) },
    job.vacancies && { icon: Users, label: t("jobs.vacancies"), value: num(job.vacancies, locale) },
    job.datePosted && { icon: CalendarDays, label: t("jobs.posted"), value: formatDate(job.datePosted, locale) },
    job.deadline && { icon: CalendarDays, label: t("jobs.deadline"), value: formatDate(job.deadline, locale) },
    job.contact && { icon: UserRound, label: t("jobs.contactPerson"), value: `${job.contact.name} · ${tl(job.contact.role, locale)}`, href: `tel:${job.contact.phone.replace(/[\s-]/g, "")}`, note: job.contact.phone },
  ].filter(Boolean) as { icon: typeof Banknote; label: string; value: string; note?: string; href?: string; accent?: boolean }[];
  const many = (job.countries ?? []).map(countryBySlug).filter((c) => !!c);

  // JobPosting only for active jobs that have a real posting date (Google requires datePosted).
  const schema =
    active && job.datePosted
      ? {
          "@context": "https://schema.org",
          "@type": "JobPosting",
          title: job.title.en,
          description: `${job.title.en} at ${job.company.en}, ${country?.name.en}. ${[job.accommodation && `Accommodation: ${job.accommodation.en}.`, job.food && `Food: ${job.food.en}.`, job.duty && `Duty: ${job.duty.en}.`].filter(Boolean).join(" ")}`,
          datePosted: job.datePosted,
          ...(job.deadline ? { validThrough: `${job.deadline}T23:59:59+06:00` } : {}),
          employmentType: "FULL_TIME",
          hiringOrganization: { "@type": "Organization", name: job.company.en },
          jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressCountry: country?.code.toUpperCase() } },
          applicantLocationRequirements: { "@type": "Country", name: "Bangladesh" },
          ...(job.salary && job.currency ? { baseSalary: { "@type": "MonetaryAmount", currency: job.currency, value: { "@type": "QuantitativeValue", value: Number(job.salary), unitText: "MONTH" } } } : {}),
          directApply: false,
          url: absoluteUrl(`/${locale}/jobs/${job.slug}/`),
          identifier: { "@type": "PropertyValue", name: site.name, value: job.slug },
        }
      : null;

  return (
    <>
      {schema && <JsonLd data={schema} />}
      <PageHero
        title={tl(job.title, locale)}
        text={tl(job.company, locale)}
        homeLabel={t("common.home")}
        crumbs={[{ href: "/jobs", label: t("nav.jobs") }, { label: tl(job.title, locale) }]}
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {country && (
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
              <Image src={`/images/flags/${country.code}.svg`} alt="" width={22} height={15} className="rounded-[2px]" />
              {tl(country.name, locale)}
            </span>
          )}
          {!country && many.map((c) => (
            <span key={c.slug} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-sm font-semibold backdrop-blur">
              <Image src={`/images/flags/${c.code}.svg`} alt="" width={22} height={15} className="rounded-[2px]" />
              {tl(c.name, locale)}
            </span>
          ))}
          {job.urgent && active && <span className="rounded-full bg-orange px-4 py-2 text-sm font-bold text-navy-900">{t("jobs.urgent")}</span>}
          {job.salary && <span className="rounded-full border border-gold/40 px-4 py-2 text-sm font-semibold text-gold">{t("jobs.salary")}: {salaryText(job, locale)}</span>}
        </div>
      </PageHero>

      <Section className="pt-10 sm:pt-14 lg:pt-16">
        <Container>
          {!active && (
            <div className="mb-10 flex gap-4 rounded-3xl border border-orange/40 bg-orange/10 p-5 text-fg">
              <AlertCircle className="size-6 shrink-0 text-orange" />
              <div>
                <p className="font-display text-lg font-bold">{t("jobs.closed")}</p>
                <p className="mt-1 text-muted">{t("jobs.closedText")}</p>
                <Link href="/jobs" className="mt-3 inline-block font-semibold text-orange-600 underline dark:text-orange">{t("nav.jobs")}</Link>
              </div>
            </div>
          )}

          <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
            <Reveal>
              {job.poster && <PosterZoom src={job.poster} alt={`${tl(job.title, locale)} — ${t("jobs.poster")}`} zoomLabel={t("jobs.zoom")} />}
            </Reveal>

            <div className="space-y-8">
              <Reveal delay={0.1}>
                <div className="rounded-[28px] border border-border bg-surface p-6 shadow-soft sm:p-8">
                  <h2 className="font-display text-2xl font-bold text-fg">{t("jobs.overview")}</h2>
                  <dl className="mt-6 divide-y divide-border">
                    {rows.map((r) => (
                      <div key={r.label} className="flex items-center justify-between gap-4 py-3.5">
                        <dt className="flex shrink-0 items-center gap-3 text-muted"><r.icon className="size-5 shrink-0 text-orange" />{r.label}</dt>
                        <dd className={`text-end font-display font-bold ${r.accent ? "text-xl text-orange-600 dark:text-orange" : "text-fg"}`}>
                          {r.value}
                          {r.note && (r.href ? <a href={r.href} dir="ltr" className="block text-sm font-semibold text-orange-600 hover:underline dark:text-orange">{r.note}</a> : <span className="block text-sm font-medium text-muted">{r.note}</span>)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {job.highlights?.length ? (
                    <div className="mt-6 rounded-2xl bg-orange/[0.07] p-5">
                      <h3 className="flex items-center gap-2 font-display font-semibold text-fg"><Sparkles className="size-4 text-orange" />{t("jobs.highlights")}</h3>
                      <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        {job.highlights.map((h) => <li key={h.en} className="flex items-start gap-2 text-fg"><CheckCircle2 className="mt-0.5 size-[18px] shrink-0 text-orange" />{tl(h, locale)}</li>)}
                      </ul>
                    </div>
                  ) : null}
                  {(job.requirements?.length || job.documents?.length) ? (
                    <div className="mt-6 grid gap-6 sm:grid-cols-2">
                      {[{ title: t("jobs.requirements"), list: job.requirements }, { title: t("jobs.documents"), list: job.documents }].map((b) =>
                        b.list?.length ? (
                          <div key={b.title}>
                            <h3 className="flex items-center gap-2 font-display font-semibold text-fg"><FileText className="size-4 text-orange" />{b.title}</h3>
                            <ul className="mt-3 space-y-2 text-muted">{b.list.map((x) => <li key={x.en} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-orange" />{tl(x, locale)}</li>)}</ul>
                          </div>
                        ) : null,
                      )}
                    </div>
                  ) : null}
                  {active && (
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-wa px-6 font-semibold text-white shadow-[0_14px_34px_-12px_rgb(37_211_102/0.8)] transition hover:-translate-y-0.5">
                        <BrandIcon name="whatsapp" className="size-5" />{t("jobs.applyWhatsapp")}
                      </a>
                      <a href="#job-apply" className="inline-flex h-14 flex-1 items-center justify-center rounded-full border border-border font-semibold text-fg transition hover:border-orange hover:text-orange">{t("form.title")}</a>
                    </div>
                  )}
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <ShareButtons title={tl(job.title, locale)} labels={{ share: t("common.share"), copy: t("common.copyLink"), copied: t("common.copied") }} />
              </Reveal>
            </div>
          </div>

          {active && (
            <div id="job-apply" className="mx-auto mt-14 max-w-3xl scroll-mt-28">
              <Reveal><ApplyForm defaultJob={job.slug} /></Reveal>
            </div>
          )}

          {more.length > 0 && (
            <div className="mt-14">
              <h2 className="mb-8 font-display text-3xl font-bold text-fg">{t("jobs.more")}</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{more.map((j) => <JobCard key={j.slug} job={j} />)}</div>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}

function many_names(job: { countries?: string[] }, locale: string) {
  return (job.countries ?? []).map((s) => tl(countryBySlug(s)?.name, locale)).filter(Boolean).join(", ");
}
