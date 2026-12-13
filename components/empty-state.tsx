import { cn } from "@/lib/utils";
import { PlaceholderArt, type ArtVariant } from "./placeholder-art";

/** Shown where real content (photos, videos, scans) has not been added yet. */
export function EmptyState({
  title,
  text,
  action,
  variants = ["plane", "city", "office"],
  tag,
  className,
}: {
  title: string;
  text: string;
  action?: React.ReactNode;
  variants?: ArtVariant[];
  tag: string;
  className?: string;
}) {
  return (
    <div className={cn("rounded-[32px] border border-border bg-surface p-4 shadow-soft sm:p-6", className)}>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {variants.map((v, i) => (
          <PlaceholderArt
            key={v + i}
            variant={v}
            tag={tag}
            className={cn("rounded-2xl transition-transform duration-700 hover:scale-[1.03]", i === 0 ? "col-span-2 aspect-[16/9] sm:col-span-1 sm:aspect-[4/5]" : "aspect-[4/5]")}
          />
        ))}
      </div>
      <div className="mx-auto max-w-xl px-2 py-8 text-center">
        <h3 className="font-display text-xl font-bold text-fg sm:text-2xl">{title}</h3>
        <p className="mt-3 text-muted">{text}</p>
        {action && <div className="mt-6 flex flex-wrap justify-center gap-3">{action}</div>}
      </div>
    </div>
  );
}
