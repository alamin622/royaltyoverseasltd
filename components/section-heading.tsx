import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  light = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "mb-12 max-w-2xl sm:mb-14",
        align === "center" ? "mx-auto text-center" : "text-start",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold",
            light ? "bg-white/10 text-gold" : "bg-orange/10 text-orange-600 dark:text-orange",
          )}
        >
          <span className="size-1.5 rounded-full bg-current" />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.1] tracking-tight text-balance",
          light ? "text-white" : "text-fg",
        )}
      >
        {title}
      </h2>
      {text && (
        <p className={cn("mt-4 text-base sm:text-lg text-pretty", light ? "text-white/70" : "text-muted")}>{text}</p>
      )}
    </Reveal>
  );
}
