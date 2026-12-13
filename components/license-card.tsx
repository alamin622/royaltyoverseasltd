import { ShieldCheck, ExternalLink } from "lucide-react";
import Image from "next/image";
import { site } from "@/data/site";

/** Framed card for the RL-2827 licence, built from data/site.ts (not a scan). */
export function LicenseCard({ title, issuer, verify, licenseLabel }: { title: string; issuer: string; verify: string; licenseLabel: string }) {
  return (
    <div className="group gold-frame rounded-[30px] p-[2px] shadow-lift transition-transform duration-700 hover:-translate-y-1 hover:rotate-[-0.5deg]">
      <div className="relative overflow-hidden rounded-[28px] bg-navy-900 p-7 text-white sm:p-10">
        <div aria-hidden className="absolute inset-3 rounded-[22px] border border-gold/25" />
        <div aria-hidden className="absolute -right-24 -top-24 size-64 rounded-full bg-royal/30 blur-3xl" />
        <div aria-hidden className="absolute -inset-x-10 top-0 h-full -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-[1.4s] group-hover:translate-x-full" />
        <div className="relative flex flex-col items-center text-center">
          <Image src="/images/brand/logo-white.png" alt="" width={797} height={369} className="h-14 w-auto opacity-95" />
          <p className="mt-6 text-sm font-semibold text-gold/90">{title}</p>
          <p className="mt-2 font-display text-5xl font-extrabold tracking-wider text-gradient-gold sm:text-6xl">{site.license}</p>
          <p className="mt-3 text-sm text-white/70">{licenseLabel}</p>
          <div className="my-6 flex w-full items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/50" />
            <span className="relative grid size-16 place-items-center rounded-full border-2 border-gold/60 bg-gold/10">
              <ShieldCheck className="size-8 text-gold" />
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/50" />
          </div>
          <p className="font-display text-lg font-semibold">{site.name}</p>
          <p className="mt-1 max-w-sm text-sm text-white/60">{issuer}</p>
          <a
            href={site.bmetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-gold px-6 text-sm font-semibold text-navy-900 transition-all hover:-translate-y-0.5 hover:bg-gold-300"
          >
            {verify}
            <ExternalLink className="size-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
