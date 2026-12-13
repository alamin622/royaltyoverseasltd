"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X, Phone, Mail, ArrowUpRight } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { BrandLogo } from "./brand-logo";
import { LangSwitch } from "./lang-switch";
import { ThemeToggle } from "./theme";
import { Button } from "./ui/button";
import { SocialLinks } from "./social-links";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type Item = { href: string; key: string; children?: { href: string; key: string }[] };
const items: Item[] = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/jobs", key: "jobs" },
  { href: "/countries", key: "countries" },
  { href: "/gallery", key: "gallery", children: [{ href: "/gallery", key: "photos" }, { href: "/videos", key: "videos" }] },
  { href: "/certificates", key: "certificates" },
  { href: "/contact", key: "contact" },
];

export function Header({ themeLabels }: { themeLabels: { light: string; dark: string } }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  // Every page opens on a dark banner, so the bar is light-on-dark until the user scrolls.
  const solid = scrolled;

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-orange focus:px-4 focus:py-2 focus:text-navy-900">
        {t("skip")}
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          solid
            ? "border-b border-border bg-[var(--header)] shadow-soft backdrop-blur-xl backdrop-saturate-150"
            : "border-b border-transparent bg-transparent",
        )}
      >
        {/* Top contact strip (desktop, only before scrolling) */}
        <div
          className={cn(
            "hidden overflow-hidden border-b border-white/10 text-white/75 transition-all duration-500 lg:block",
            solid ? "max-h-0 opacity-0" : "max-h-12 opacity-100",
          )}
        >
          <div className="mx-auto flex h-10 max-w-[1280px] items-center justify-between px-8 text-[13px]">
            <div className="flex items-center gap-6">
              <a href={site.phoneHref} className="flex items-center gap-2 hover:text-gold"><Phone className="size-3.5" /><span dir="ltr">{site.phone}</span></a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-gold"><Mail className="size-3.5" />{site.email}</a>
            </div>
            <div className="flex items-center gap-4">
              <span className="rounded-full border border-gold/40 px-2.5 py-0.5 font-semibold tracking-wide text-gold">{site.license}</span>
              <SocialLinks size="sm" tone="light" />
            </div>
          </div>
        </div>

        <div className={cn("mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 transition-all duration-500 sm:px-6 lg:px-8", solid ? "h-16 sm:h-[72px]" : "h-[72px] sm:h-20")}>
          <Link href="/" className="shrink-0" aria-label="Royalty Overseas — Home">
            <BrandLogo variant={solid ? "auto" : "white"} className={cn("transition-all duration-500", solid ? "h-9 sm:h-10" : "h-10 sm:h-12")} />
          </Link>

          <nav className="hidden xl:block" aria-label="Main">
            <ul className="flex items-center gap-1">
              {items.map((it) => (
                <li key={it.key} className="group relative">
                  <Link
                    href={it.href}
                    className={cn(
                      "relative flex h-11 items-center gap-1 rounded-full px-3.5 text-[15px] font-medium transition-colors",
                      solid ? "text-fg/80 hover:text-fg" : "text-white/80 hover:text-white",
                      isActive(it.href) && (solid ? "text-fg" : "text-white"),
                    )}
                  >
                    {t(it.key)}
                    {it.children && <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" />}
                    {isActive(it.href) && (
                      <motion.span layoutId="nav-dot" className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-orange" />
                    )}
                  </Link>
                  {it.children && (
                    <div className="invisible absolute left-1/2 top-full w-48 -translate-x-1/2 translate-y-2 pt-2 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="rounded-2xl border border-border bg-surface p-2 shadow-lift">
                        {it.children.map((c) => (
                          <Link key={c.key} href={c.href} className="flex h-11 items-center justify-between rounded-xl px-3 text-sm font-medium text-fg hover:bg-surface-2">
                            {t(c.key)} <ArrowUpRight className="rtl-flip size-4 text-muted" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LangSwitch className={cn("hidden sm:inline-flex", solid ? "border-border text-fg hover:border-orange" : "border-white/20 text-white hover:border-white/60")} />
            <ThemeToggle label={themeLabels} className={solid ? "border-border text-fg hover:border-orange" : "border-white/20 text-white hover:border-white/60"} />
            <Button asChild size="md" className="hidden md:inline-flex">
              <Link href="/apply">{t("apply")}</Link>
            </Button>

            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  aria-label={t("menu")}
                  className={cn("grid size-11 place-items-center rounded-full border xl:hidden", solid ? "border-border text-fg" : "border-white/20 text-white")}
                >
                  <Menu className="size-5" />
                </button>
              </Dialog.Trigger>
              <AnimatePresence>
                {open && (
                  <Dialog.Portal forceMount>
                    <Dialog.Overlay asChild>
                      <motion.div className="fixed inset-0 z-[60] bg-navy-950/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
                    </Dialog.Overlay>
                    <Dialog.Content asChild>
                      <motion.div
                        className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-sm flex-col overflow-y-auto bg-hero text-white shadow-2xl"
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 30, stiffness: 280 }}
                      >
                        <Dialog.Title className="sr-only">{t("menu")}</Dialog.Title>
                        <div className="flex h-[72px] items-center justify-between px-5">
                          <BrandLogo variant="white" className="h-10" />
                          <Dialog.Close className="grid size-11 place-items-center rounded-full border border-white/20" aria-label={t("close")}>
                            <X className="size-5" />
                          </Dialog.Close>
                        </div>
                        <nav className="flex-1 px-3 py-4" aria-label="Mobile">
                          {items.flatMap((it) => (it.children ? it.children : [it])).map((it, i) => (
                            <motion.div key={it.key} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.04 }}>
                              <Link
                                href={it.href}
                                className={cn(
                                  "flex h-14 items-center justify-between rounded-2xl px-4 text-lg font-medium",
                                  isActive(it.href) ? "bg-white/10 text-gold" : "text-white/85 hover:bg-white/5",
                                )}
                              >
                                {t(it.key)}
                                <ArrowUpRight className="rtl-flip size-4 opacity-50" />
                              </Link>
                            </motion.div>
                          ))}
                        </nav>
                        <div className="space-y-3 border-t border-white/10 p-5">
                          <Button asChild size="lg" className="w-full"><Link href="/apply">{t("apply")}</Link></Button>
                          <div className="flex items-center justify-between gap-3">
                            <LangSwitch full up className="border-white/20 text-white" />
                            <SocialLinks tone="light" />
                          </div>
                          <p className="text-center text-xs font-semibold tracking-wide text-gold">{site.name} · {site.license}</p>
                        </div>
                      </motion.div>
                    </Dialog.Content>
                  </Dialog.Portal>
                )}
              </AnimatePresence>
            </Dialog.Root>
          </div>
        </div>
      </header>
    </>
  );
}
