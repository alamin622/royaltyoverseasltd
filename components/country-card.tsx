import Image from "next/image";
import { ArrowUpRight, Briefcase } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PlaceholderArt } from "./placeholder-art";
import type { Country } from "@/data/types";
import { tl } from "@/lib/utils";

export function CountryCard({ country, locale, jobsLabel, wide = false }: { country: Country; locale: string; jobsLabel: string; wide?: boolean }) {
  return (
    <Link
      href={`/countries/${country.slug}`}
      className={`group relative block overflow-hidden rounded-[28px] shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift ${wide ? "aspect-[4/3] sm:aspect-[21/9]" : "aspect-[4/5]"}`}
    >
      <PlaceholderArt variant="desert" className="absolute inset-0 transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white sm:p-8">
        <div>
          <Image src={`/images/flags/${country.code}.svg`} alt="" width={48} height={32} className="mb-4 rounded-md shadow-lg ring-2 ring-white/30" />
          <h3 className="font-display text-2xl font-bold sm:text-3xl">{tl(country.name, locale)}</h3>
          {wide && country.description.bn && <p className="mt-2 max-w-xl text-sm text-white/75 sm:text-base">{tl(country.description, locale)}</p>}
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm backdrop-blur">
            <Briefcase className="size-4 text-gold" />
            {jobsLabel}
          </p>
        </div>
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-navy-900 transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight className="rtl-flip size-5" />
        </span>
      </div>
    </Link>
  );
}
