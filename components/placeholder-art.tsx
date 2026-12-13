import { cn } from "@/lib/utils";

export type ArtVariant = "plane" | "city" | "office" | "globe" | "desert" | "night";

const skies: Record<ArtVariant, [string, string, string]> = {
  plane: ["#0a1f5c", "#1e4fd8", "#f3dc9e"],
  city: ["#06143d", "#12307f", "#f39c1f"],
  office: ["#0f1e4a", "#1e4fd8", "#8fb3ff"],
  globe: ["#040b22", "#0a1f5c", "#1e4fd8"],
  desert: ["#12307f", "#f39c1f", "#f3dc9e"],
  night: ["#040b22", "#06143d", "#12307f"],
};

/**
 * Branded illustration used wherever a real photo is not available yet.
 * Always shows a small "sample" tag so it is never mistaken for a company photo.
 */
export function PlaceholderArt({
  variant = "plane",
  label,
  className,
  tag,
}: {
  variant?: ArtVariant;
  label?: string;
  tag?: string;
  className?: string;
}) {
  const [a, b, c] = skies[variant];
  const id = `pa-${variant}`;
  return (
    <div className={cn("relative isolate overflow-hidden", className)} role="img" aria-label={label}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={a} />
            <stop offset="0.65" stopColor={b} />
            <stop offset="1" stopColor={c} />
          </linearGradient>
          <linearGradient id={`${id}-arc`} x1="0" x2="1">
            <stop offset="0" stopColor="#f39c1f" stopOpacity="0" />
            <stop offset="1" stopColor="#f39c1f" />
          </linearGradient>
          <radialGradient id={`${id}-sun`}>
            <stop offset="0" stopColor="#fff6df" />
            <stop offset="1" stopColor="#fff6df" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#${id}-sky)`} />
        {[...Array(18)].map((_, i) => (
          <circle key={i} cx={(i * 97) % 400} cy={(i * 53) % 150} r={i % 3 === 0 ? 1.4 : 0.8} fill="#fff" opacity={variant === "night" || variant === "globe" ? 0.7 : 0.35} />
        ))}
        {(variant === "plane" || variant === "desert") && <circle cx="300" cy="210" r="90" fill={`url(#${id}-sun)`} opacity="0.8" />}

        {variant === "globe" && (
          <g>
            <circle cx="200" cy="330" r="200" fill="#0a1f5c" stroke="#1e4fd8" strokeOpacity="0.6" />
            {[...Array(7)].map((_, i) => (
              <ellipse key={i} cx="200" cy="330" rx={200 - i * 30} ry="200" fill="none" stroke="#8fb3ff" strokeOpacity="0.15" />
            ))}
            {[...Array(5)].map((_, i) => (
              <line key={i} x1="0" x2="400" y1={160 + i * 30} y2={160 + i * 30} stroke="#8fb3ff" strokeOpacity="0.1" />
            ))}
          </g>
        )}

        {(variant === "city" || variant === "night" || variant === "desert") && (
          <g fill="#040b22" opacity={variant === "desert" ? 0.55 : 0.85}>
            <path d="M0 300V230h30v-20h18v20h20v-50h24v50h14v-80h10l6-24 6 24h10v80h22v-36h26v36h18v-60h30v60h16v-22h20v22h26v-70l14-18 14 18v70h20v-40h24v40h22V200h22v100Z" />
          </g>
        )}
        {variant === "desert" && <path d="M0 300c60-40 120-40 200-14s140 10 200-20v34Z" fill="#f3dc9e" opacity="0.8" />}

        {variant === "office" && (
          <g>
            <rect x="120" y="70" width="160" height="230" rx="6" fill="#06143d" opacity="0.9" />
            {[...Array(8)].map((_, r) =>
              [...Array(5)].map((_, col) => (
                <rect key={`${r}-${col}`} x={134 + col * 28} y={86 + r * 26} width="18" height="14" rx="2" fill={(r + col) % 3 === 0 ? "#f3dc9e" : "#1e4fd8"} opacity={(r + col) % 3 === 0 ? 0.9 : 0.5} />
              )),
            )}
            <rect x="40" y="160" width="70" height="140" rx="4" fill="#0a1f5c" />
            <rect x="290" y="130" width="80" height="170" rx="4" fill="#0a1f5c" />
          </g>
        )}

        <path d="M-10 250 Q 160 100 330 110" fill="none" stroke={`url(#${id}-arc)`} strokeWidth="4" strokeLinecap="round" />
        <g transform="translate(318 92) rotate(-8) scale(0.9)" fill="#fff">
          <path d="M0 18 54 14c6 0 10 2 10 4s-4 4-10 4L0 18Z" />
          <path d="M22 16 8 0h7l22 15ZM22 20 10 36h7l20-16ZM2 17 -6 7h5l9 10Z" />
        </g>
      </svg>
      {tag && (
        <span className="absolute start-3 top-3 rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-semibold text-white/90 backdrop-blur">
          {tag}
        </span>
      )}
    </div>
  );
}
