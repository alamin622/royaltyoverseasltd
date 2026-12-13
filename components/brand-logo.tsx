import Image from "next/image";
import { cn } from "@/lib/utils";

/** The company logo: white version on dark grounds, navy version on light grounds. */
export function BrandLogo({ variant = "auto", className }: { variant?: "white" | "navy" | "auto"; className?: string }) {
  const pic = (src: string, cls?: string) => (
    <Image src={src} alt="Royalty Overseas Service Ltd." width={797} height={369} priority className={cn("h-full w-auto", cls)} />
  );
  return (
    <span className={cn("relative block h-10 sm:h-11", className)}>
      {variant === "white" && pic("/images/brand/logo-white.png")}
      {variant === "navy" && pic("/images/brand/logo-navy.png")}
      {variant === "auto" && (
        <>
          {pic("/images/brand/logo-navy.png", "dark:hidden")}
          {pic("/images/brand/logo-white.png", "hidden dark:block")}
        </>
      )}
    </span>
  );
}
