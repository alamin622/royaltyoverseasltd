import {
  Briefcase, Stamp, Stethoscope, ShieldCheck, Plane, MoonStar, Map, ClipboardList, UserCheck,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  briefcase: Briefcase, stamp: Stamp, stethoscope: Stethoscope, "shield-check": ShieldCheck, plane: Plane,
  "moon-star": MoonStar, map: Map, "clipboard-list": ClipboardList, "user-check": UserCheck,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = icons[name] ?? Briefcase;
  return <C className={className} aria-hidden />;
}
