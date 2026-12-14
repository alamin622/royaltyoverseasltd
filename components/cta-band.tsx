import { getTranslations } from "next-intl/server";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "./ui/button";
import { Stars } from "./sections/stars";
import { Reveal } from "./reveal";
import { BrandIcon } from "./social-links";
import { site } from "@/data/site";
import { waLink } from "@/lib/utils";

/** Closing call-to-action band used at the bottom of inner pages. */
export async function CtaBand() {
  const t = await getTranslations();
  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[36px] bg-hero px-6 py-14 text-center text-white shadow-lift sm:px-12 sm:py-20">
            <Stars count={40} className="absolute inset-0 -z-10" />
            <div aria-hidden className="absolute -left-20 -top-20 -z-10 size-72 rounded-full bg-orange/20 blur-3xl" />
            <div aria-hidden className="absolute -bottom-24 -right-10 -z-10 size-80 rounded-full bg-royal/40 blur-3xl" />
            <p className="text-sm font-semibold text-gold">{t("sections.ctaEyebrow")}</p>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-[clamp(1.9rem,4.5vw,3.2rem)] font-bold leading-tight">{t("sections.ctaTitle")}</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">{t("sections.ctaText")}</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="group"><Link href="/apply">{t("common.applyNow")}<ArrowRight className="rtl-flip transition-transform group-hover:translate-x-1" /></Link></Button>
              <Button asChild size="lg" variant="whatsapp"><a href={waLink(t("form.msgHello"))} target="_blank" rel="noopener noreferrer"><BrandIcon name="whatsapp" />{t("common.whatsapp")}</a></Button>
              <Button asChild size="lg" variant="ghostLight"><a href={site.phoneHref}><Phone /><span dir="ltr">{site.phone}</span></a></Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
