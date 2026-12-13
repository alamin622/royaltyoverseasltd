"use client";
import { useReduceMotion } from "@/lib/use-reduce-motion";
import { motion } from "motion/react";

/** The hero picture: a night globe with the flight route from Dhaka to Riyadh. */
export function GlobeScene({ from, to }: { from: string; to: string }) {
  const reduce = useReduceMotion();
  const route = "M 352 214 C 300 110, 190 100, 150 196";
  return (
    <svg viewBox="0 0 500 500" className="h-auto w-full" role="img" aria-label={`${from} → ${to}`}>
      <defs>
        <radialGradient id="g-body" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#1e4fd8" />
          <stop offset="0.55" stopColor="#0a1f5c" />
          <stop offset="1" stopColor="#040b22" />
        </radialGradient>
        <radialGradient id="g-glow" r="50%">
          <stop offset="0.7" stopColor="#1e4fd8" stopOpacity="0.45" />
          <stop offset="1" stopColor="#1e4fd8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="g-route" x1="1" x2="0">
          <stop offset="0" stopColor="#f39c1f" />
          <stop offset="1" stopColor="#f3dc9e" />
        </linearGradient>
        <clipPath id="g-clip"><circle cx="250" cy="250" r="190" /></clipPath>
      </defs>

      <circle cx="250" cy="250" r="245" fill="url(#g-glow)" />
      <circle cx="250" cy="250" r="190" fill="url(#g-body)" />

      <g clipPath="url(#g-clip)" fill="none" stroke="#8fb3ff" strokeOpacity="0.16">
        {[...Array(8)].map((_, i) => (
          <ellipse key={`m${i}`} cx="250" cy="250" rx={190 - i * 24} ry="190" />
        ))}
        {[...Array(9)].map((_, i) => (
          <line key={`p${i}`} x1="40" x2="460" y1={90 + i * 40} y2={90 + i * 40} />
        ))}
      </g>
      {/* simplified land masses: Arabia (left) and South Asia (right) */}
      <g clipPath="url(#g-clip)" fill="#3b6cf0" fillOpacity="0.35">
        <path d="M96 168c18-10 44-8 62 6 14 11 14 30 30 40 12 8 10 26-2 36-16 13-38 10-52 22-12 10-28 4-34-10-8-18-24-28-26-48-2-20 6-38 22-46Z" />
        <path d="M300 150c22-8 48-2 62 14 10 11 26 10 36 22 9 11 2 26-10 30-14 5-18 20-28 32-8 10-22 8-28-4-6-13-20-18-28-30-10-14-24-26-20-42 2-10 8-18 16-22Z" />
        <path d="M200 330c20-6 40 4 50 18s-4 34-22 38-36-6-40-22 0-30 12-34Z" fillOpacity="0.2" />
      </g>
      <circle cx="250" cy="250" r="190" fill="none" stroke="#8fb3ff" strokeOpacity="0.35" />
      <path d="M118 120 A190 190 0 0 1 300 68" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />

      {/* route */}
      <path d={route} fill="none" stroke="#f39c1f" strokeOpacity="0.2" strokeWidth="6" strokeLinecap="round" />
      <motion.path
        d={route}
        fill="none"
        stroke="url(#g-route)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="1 0"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.2, ease: "easeInOut", delay: 0.6 }}
      />

      {/* cities */}
      {[
        { x: 352, y: 214, label: from, anchor: "start" as const, dx: 14 },
        { x: 150, y: 196, label: to, anchor: "end" as const, dx: -14 },
      ].map((c) => (
        <g key={c.label}>
          <circle cx={c.x} cy={c.y} r="14" fill="#f39c1f" fillOpacity="0.18">
            {!reduce && <animate attributeName="r" values="8;18;8" dur="2.6s" repeatCount="indefinite" />}
          </circle>
          <circle cx={c.x} cy={c.y} r="5.5" fill="#f39c1f" stroke="#fff" strokeWidth="2" />
          <text x={c.x + c.dx} y={c.y + 26} textAnchor={c.anchor} fill="#fff" fontSize="15" fontWeight="600" style={{ fontFamily: "var(--font-sans)" }}>
            {c.label}
          </text>
        </g>
      ))}

      {/* plane following the route */}
      <g>
        <path d="M-12 0 L12 0 M0 0 L-6 -9 M0 0 L-6 9 M-11 0 L-14 -4 M-11 0 L-14 4" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        {!reduce ? (
          <animateMotion dur="6s" repeatCount="indefinite" rotate="auto" path={route} begin="1s" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.55 1" />
        ) : (
          <animateMotion dur="0.01s" fill="freeze" rotate="auto" path={route} keyPoints="0.5;0.5" keyTimes="0;1" />
        )}
      </g>

      {/* orbit ring */}
      <ellipse cx="250" cy="250" rx="236" ry="70" fill="none" stroke="#e8c46a" strokeOpacity="0.35" strokeDasharray="2 8" transform="rotate(-18 250 250)" />
    </svg>
  );
}
