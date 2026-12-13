import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Icon } from "./icon";
import { Spotlight } from "./spotlight";
import type { Service } from "@/data/types";
import { tl } from "@/lib/utils";

export function ServiceCard({ service, locale, index, more }: { service: Service; locale: string; index: number; more: string }) {
  return (
    <Link href={`/services/${service.slug}`} className="block h-full">
      <Spotlight className="h-full rounded-[28px] border border-border bg-surface p-7 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-orange/40 hover:shadow-lift">
        <div className="flex items-start justify-between">
          <span className="relative grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-navy-800 to-royal text-white shadow-lg transition-transform duration-500 group-hover/spot:-rotate-6 group-hover/spot:scale-110">
            <Icon name={service.icon} className="size-6" />
            <span className="absolute -right-1 -top-1 size-3 rounded-full bg-orange ring-4 ring-surface" />
          </span>
          <span className="font-display text-5xl font-extrabold text-fg/[0.06] transition-colors duration-500 group-hover/spot:text-orange/20">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <h3 className="mt-6 font-display text-xl font-bold text-fg">{tl(service.title, locale)}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{tl(service.short, locale)}</p>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 dark:text-orange">
          {more}
          <ArrowUpRight className="rtl-flip size-4 transition-transform duration-300 group-hover/spot:-translate-y-0.5 group-hover/spot:translate-x-0.5" />
        </span>
      </Spotlight>
    </Link>
  );
}
