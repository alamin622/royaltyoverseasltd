import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Stars } from "./sections/stars";
import { Reveal } from "./reveal";

/** Dark banner at the top of every inner page, with breadcrumbs. */
export function PageHero({
  title,
  text,
  crumbs,
  homeLabel,
  children,
}: {
  title: string;
  text?: string;
  crumbs: { href?: string; label: string }[];
  homeLabel: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-hero pb-20 pt-36 text-white sm:pb-24 sm:pt-44">
      <Stars count={40} className="absolute inset-0 -z-10" />
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-50" />
      <svg aria-hidden viewBox="0 0 1200 300" className="absolute -right-20 top-10 -z-10 hidden w-[720px] opacity-60 md:block">
        <path d="M20 280 Q 600 -40 1180 120" fill="none" stroke="#f39c1f" strokeWidth="3" strokeDasharray="4 10" strokeLinecap="round" />
      </svg>
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-white/60">
            <Link href="/" className="hover:text-gold">{homeLabel}</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="rtl-flip size-3.5" />
                {c.href ? <Link href={c.href} className="hover:text-gold">{c.label}</Link> : <span className="text-white/90">{c.label}</span>}
              </span>
            ))}
          </nav>
          <h1 className="max-w-3xl font-display text-[clamp(2.2rem,5.5vw,4rem)] font-extrabold leading-[1.08] tracking-tight text-balance">{title}</h1>
          {text && <p className="mt-5 max-w-2xl text-base text-white/70 sm:text-lg">{text}</p>}
          {children}
        </Reveal>
      </div>
      <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute -bottom-px left-0 h-10 w-full text-bg sm:h-14">
        <path d="M0 80V40C240 0 480 0 720 26s480 40 720 0v54Z" fill="currentColor" />
      </svg>
    </section>
  );
}
