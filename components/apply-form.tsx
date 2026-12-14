"use client";
import { forwardRef, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { CheckCircle2, ChevronDown, Pencil, ShieldCheck, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { BrandIcon } from "./social-links";
import { formCountries } from "@/data/form-countries";
import { districts } from "@/data/districts";
import { site } from "@/data/site";
import { activeCountries, activeJobs, activeServices, cn, tl, waLink } from "@/lib/utils";

const COOLDOWN = 30;
const fieldCls =
  "h-[52px] w-full rounded-2xl border border-border bg-bg px-4 text-base text-fg outline-none transition placeholder:text-muted/70 hover:border-fg/20 focus:border-orange focus:ring-4 focus:ring-orange/15";

const Select = forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(function Select({ children, className, ...rest }, ref) {
  return (
    <div className="relative">
      <select ref={ref} className={cn(fieldCls, "appearance-none pe-10", className)} {...rest}>{children}</select>
      <ChevronDown className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
    </div>
  );
});

export function ApplyForm({ defaultJob, defaultService, defaultCountry, compact = false }: { defaultJob?: string; defaultService?: string; defaultCountry?: string; compact?: boolean }) {
  const t = useTranslations("form");
  const locale = useLocale();
  const services = activeServices();
  const countries = useMemo(() => {
    const live = activeCountries().map((c) => ({ slug: c.slug, name: c.name }));
    return [...live, ...formCountries.filter((f) => !live.some((c) => c.slug === f.slug))];
  }, []);
  const jobs = activeJobs();

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(3, t("errName")),
        phone: z.string().trim().regex(/^(?:\+?88)?01[3-9]\d{8}$/, t("errPhone")),
        whatsapp: z.string().trim().regex(/^$|^(?:\+?\d{1,3})?0?1\d{9}$/, t("errWhatsapp")).optional(),
        age: z.coerce.number({ message: t("errAge") }).int().min(18, t("errAge")).max(55, t("errAge")),
        district: z.string().min(1, t("errRequired")),
        service: z.string().min(1, t("errRequired")),
        country: z.string().min(1, t("errRequired")),
        job: z.string().optional(),
        passport: z.enum(["yes", "no"], { message: t("errRequired") }),
        experience: z.string().optional(),
        message: z.string().max(500).optional(),
        consent: z.literal(true, { message: t("errConsent") }),
        website: z.string().max(0).optional(), // honeypot
      }),
    [t],
  );
  type Values = z.input<typeof schema>;

  const { register, handleSubmit, formState, setValue, watch } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      service: defaultService ?? (defaultJob ? services[0]?.slug : ""),
      country: defaultCountry ?? (defaultJob ? jobs.find((j) => j.slug === defaultJob)?.country || "any" : "") ?? "",
      job: defaultJob ?? "",
      consent: false as unknown as true,
    },
  });
  const errors = formState.errors;

  // Allow /apply/?job=<slug> links.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const j = p.get("job");
    const found = j && jobs.find((x) => x.slug === j);
    if (found) {
      setValue("job", found.slug);
      setValue("country", found.country || "any");
      if (services[0]) setValue("service", services[0].slug);
    }
  }, [jobs, services, setValue]);

  const [preview, setPreview] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [wait, setWait] = useState(0);
  useEffect(() => {
    if (wait <= 0) return;
    const id = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(id);
  }, [wait]);

  const consent = watch("consent");

  const onSubmit = (v: Values) => {
    if (v.website) return;
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    const ref = `RO-${String(now.getFullYear()).slice(2)}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;
    const svc = services.find((s) => s.slug === v.service);
    const cty = countries.find((c) => c.slug === v.country);
    const job = jobs.find((j) => j.slug === v.job);
    const dist = districts.find((d) => d.en === v.district);
    const L = (bn: string, en: string) => (locale === "bn" ? bn : en);
    const lines = [
      `${t("msgHello")}`,
      `${t("msgIntro")} (Ref: ${ref})`,
      "",
      `${L("নাম", "Name")}: ${v.name}`,
      `${L("মোবাইল", "Mobile")}: ${v.phone}`,
      v.whatsapp ? `WhatsApp: ${v.whatsapp}` : "",
      `${L("বয়স", "Age")}: ${v.age} | ${L("জেলা", "District")}: ${dist ? tl(dist, locale) : v.district}`,
      `${L("সার্ভিস", "Service")}: ${svc ? tl(svc.title, locale) : v.service}`,
      `${L("দেশ", "Country")}: ${cty ? tl(cty.name, locale) : v.country}`,
      `${L("চাকরি", "Job")}: ${job ? tl(job.title, locale) : t("anyJob")}`,
      `${L("পাসপোর্ট", "Passport")}: ${v.passport === "yes" ? t("yes") : t("noPassport")}`,
      v.experience ? `${L("অভিজ্ঞতা", "Experience")}: ${v.experience}` : "",
      v.message ? `${L("বার্তা", "Message")}: ${v.message}` : "",
    ].filter((l, i) => l !== "" || i === 2);
    setPreview(lines.join("\n"));
  };

  const open = () => {
    if (!preview) return;
    window.open(waLink(preview), "_blank", "noopener,noreferrer");
    setPreview(null);
    setSent(true);
    setWait(COOLDOWN);
  };

  const field = fieldCls;
  const label = "mb-1.5 block text-sm font-semibold text-fg";
  const err = (m?: string) => (m ? <p className="mt-1.5 text-sm text-red-600 dark:text-red-400" role="alert">{m}</p> : null);
  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className={cn("rounded-[32px] border border-border bg-surface p-5 shadow-lift sm:p-8", compact && "sm:p-7")}>
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl font-bold text-fg">{t("title")}</h3>
            <p className="mt-1 text-sm text-muted">{t("subtitle")}</p>
          </div>
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-wa/10 text-wa"><BrandIcon name="whatsapp" className="size-6" /></span>
        </div>

        <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden {...register("website")} />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="f-name" className={label}>{t("name")} *</label>
            <input id="f-name" autoComplete="name" placeholder={t("namePh")} className={field} aria-invalid={!!errors.name} {...register("name")} />
            {err(errors.name?.message)}
          </div>
          <div>
            <label htmlFor="f-phone" className={label}>{t("phone")} *</label>
            <input id="f-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={t("phonePh")} className={field} aria-invalid={!!errors.phone} {...register("phone")} />
            {err(errors.phone?.message)}
          </div>
          <div>
            <label htmlFor="f-wa" className={label}>{t("whatsapp")}</label>
            <input id="f-wa" type="tel" inputMode="tel" placeholder={t("whatsappPh")} className={field} {...register("whatsapp")} />
            {err(errors.whatsapp?.message)}
          </div>
          <div>
            <label htmlFor="f-age" className={label}>{t("age")} *</label>
            <input id="f-age" type="number" inputMode="numeric" min={18} max={55} className={field} aria-invalid={!!errors.age} {...register("age")} />
            {err(errors.age?.message)}
          </div>
          <div>
            <label htmlFor="f-district" className={label}>{t("district")} *</label>
            <Select id="f-district" defaultValue="" aria-invalid={!!errors.district} {...register("district")}>
              <option value="" disabled>{t("select")}</option>
              {districts.map((d) => <option key={d.en} value={d.en}>{tl(d, locale)}</option>)}
            </Select>
            {err(errors.district?.message)}
          </div>
          <div>
            <label htmlFor="f-service" className={label}>{t("service")} *</label>
            <Select id="f-service" aria-invalid={!!errors.service} {...register("service")}>
              <option value="" disabled>{t("select")}</option>
              {services.map((s) => <option key={s.slug} value={s.slug}>{tl(s.title, locale)}</option>)}
            </Select>
            {err(errors.service?.message)}
          </div>
          <div>
            <label htmlFor="f-country" className={label}>{t("country")} *</label>
            <Select id="f-country" aria-invalid={!!errors.country} {...register("country")}>
              <option value="" disabled>{t("select")}</option>
              {countries.map((c) => <option key={c.slug} value={c.slug}>{tl(c.name, locale)}</option>)}
            </Select>
            {err(errors.country?.message)}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="f-job" className={label}>{t("job")}</label>
            <Select id="f-job" {...register("job")}>
              <option value="">{t("anyJob")}</option>
              {jobs.map((j) => <option key={j.slug} value={j.slug}>{tl(j.title, locale)} — {tl(j.company, locale)}</option>)}
            </Select>
          </div>
          <fieldset className="sm:col-span-1">
            <legend className={label}>{t("passport")} *</legend>
            <div className="grid grid-cols-2 gap-2">
              {(["yes", "no"] as const).map((v) => (
                <label key={v} className="relative cursor-pointer">
                  <input type="radio" value={v} className="peer sr-only" {...register("passport")} />
                  <span className="flex h-[52px] items-center justify-center rounded-2xl border border-border bg-bg font-semibold text-fg transition peer-checked:border-orange peer-checked:bg-orange/10 peer-checked:text-orange-600 peer-focus-visible:ring-4 peer-focus-visible:ring-orange/20 dark:peer-checked:text-orange">
                    {t(v)}
                  </span>
                </label>
              ))}
            </div>
            {err(errors.passport?.message)}
          </fieldset>
          <div>
            <label htmlFor="f-exp" className={label}>{t("experience")}</label>
            <Select id="f-exp" defaultValue="" {...register("experience")}>
              <option value="">{t("select")}</option>
              <option value={t("exp0")}>{t("exp0")}</option>
              <option value={t("exp1")}>{t("exp1")}</option>
              <option value={t("exp3")}>{t("exp3")}</option>
            </Select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="f-msg" className={label}>{t("message")}</label>
            <textarea id="f-msg" rows={3} placeholder={t("messagePh")} className={cn(field, "h-auto resize-none py-3")} {...register("message")} />
          </div>
        </div>

        <label htmlFor="f-consent" className={cn("mt-5 flex cursor-pointer gap-3 rounded-2xl border p-4 transition", consent ? "border-wa/50 bg-wa/[0.06]" : "border-border bg-bg", errors.consent && "border-red-500/60")}>
          <input id="f-consent" type="checkbox" className="mt-0.5 size-5 shrink-0 accent-[#25d366]" {...register("consent")} />
          <span className="text-sm leading-relaxed text-fg/85">
            {t("consent")}{" "}
            <Link href="/privacy" className="font-semibold text-orange-600 underline underline-offset-2 dark:text-orange">{t("privacy")}</Link>
          </span>
        </label>
        {err(errors.consent?.message)}

        <button
          type="submit"
          disabled={wait > 0}
          className="group mt-6 flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-wa text-base font-semibold text-white shadow-[0_14px_34px_-12px_rgb(37_211_102/0.8)] transition-all hover:-translate-y-0.5 hover:bg-[#1ebe5a] disabled:translate-y-0 disabled:opacity-60"
        >
          <BrandIcon name="whatsapp" className="size-5 transition-transform group-hover:scale-110" />
          {wait > 0 ? t("wait", { seconds: wait }) : t("submit")}
        </button>

        <AnimatePresence>
          {sent && (
            <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 flex items-center gap-2 rounded-2xl bg-wa/10 p-4 text-sm font-medium text-fg" role="status">
              <CheckCircle2 className="size-5 shrink-0 text-wa" />
              {t("thanks")}
            </motion.p>
          )}
        </AnimatePresence>
      </form>

      <Dialog.Root open={preview !== null} onOpenChange={(o) => !o && setPreview(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-navy-950/70 backdrop-blur-sm data-[state=open]:animate-[fade-in_200ms]" />
          <Dialog.Content className="fixed inset-x-3 bottom-3 z-[71] mx-auto max-h-[88svh] max-w-lg overflow-y-auto rounded-[28px] border border-border bg-surface p-6 shadow-2xl data-[state=open]:animate-[pop-in_300ms_cubic-bezier(.22,1,.36,1)] sm:inset-x-0 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Dialog.Title className="font-display text-xl font-bold text-fg">{t("previewTitle")}</Dialog.Title>
                <Dialog.Description className="mt-1 text-sm text-muted">{t("previewText", { phone: site.phone })}</Dialog.Description>
              </div>
              <Dialog.Close className="grid size-10 shrink-0 place-items-center rounded-full bg-surface-2 text-fg" aria-label="Close"><X className="size-4" /></Dialog.Close>
            </div>
            <div className="mt-5 rounded-2xl bg-[#e7ffdb] p-4 text-[15px] leading-relaxed text-[#111b21] shadow-inner dark:bg-[#005c4b] dark:text-white">
              <pre className="whitespace-pre-wrap break-words font-sans">{preview}</pre>
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-muted"><ShieldCheck className="size-4 text-wa" />{t("consent")}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button type="button" onClick={() => setPreview(null)} className="flex h-12 items-center justify-center gap-2 rounded-full border border-border font-semibold text-fg transition hover:border-orange">
                <Pencil className="size-4" />{t("edit")}
              </button>
              <button type="button" onClick={open} className="flex h-12 items-center justify-center gap-2 rounded-full bg-wa font-semibold text-white transition hover:bg-[#1ebe5a]">
                <BrandIcon name="whatsapp" className="size-5" />{t("openWhatsapp")}
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
