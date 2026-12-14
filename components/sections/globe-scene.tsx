"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useReduceMotion } from "@/lib/use-reduce-motion";

export type GlobeCity = { id: string; label: string };

/** Approximate positions on the 500×500 globe (west → east, north → south). */
const POS: Record<string, { x: number; y: number; dx: number; dy: number; anchor: "start" | "middle" | "end" }> = {
  dhaka: { x: 350, y: 206, dx: 0, dy: -18, anchor: "middle" },
  italy: { x: 118, y: 136, dx: 0, dy: -14, anchor: "middle" },
  greece: { x: 158, y: 160, dx: 0, dy: 24, anchor: "middle" },
  kuwait: { x: 214, y: 176, dx: 0, dy: -14, anchor: "middle" },
  saudi: { x: 196, y: 228, dx: -10, dy: 20, anchor: "end" },
  dubai: { x: 262, y: 214, dx: 0, dy: 24, anchor: "middle" },
  malaysia: { x: 366, y: 296, dx: -12, dy: 5, anchor: "end" },
  singapore: { x: 392, y: 326, dx: 12, dy: 5, anchor: "start" },
};

/** The plane's tour: Dhaka → each destination in turn, hopping country to country. */
const TOUR = ["dhaka", "saudi", "kuwait", "dubai", "malaysia", "singapore", "italy", "greece"];

function arc(a: string, b: string) {
  const p = POS[a];
  const q = POS[b];
  const mx = (p.x + q.x) / 2;
  const my = (p.y + q.y) / 2;
  const len = Math.hypot(q.x - p.x, q.y - p.y);
  // control point lifted "above" the chord so every flight curves over the globe
  const lift = Math.max(30, len * 0.38);
  return { p, q, c: { x: mx, y: my - lift }, d: `M ${p.x} ${p.y} Q ${mx} ${my - lift} ${q.x} ${q.y}` };
}

function bezier(t: number, p: { x: number; y: number }, c: { x: number; y: number }, q: { x: number; y: number }) {
  const u = 1 - t;
  return {
    x: u * u * p.x + 2 * u * t * c.x + t * t * q.x,
    y: u * u * p.y + 2 * u * t * c.y + t * t * q.y,
    // derivative → heading of the plane
    dx: 2 * u * (c.x - p.x) + 2 * t * (q.x - c.x),
    dy: 2 * u * (c.y - p.y) + 2 * t * (q.y - c.y),
  };
}

const R = 190;
const MERIDIANS = 7;
/** Front-facing meridian at longitude a (radians, −π/2…π/2) as an SVG arc from pole to pole. */
function meridian(a: number) {
  const rx = Math.abs(Math.sin(a)) * R;
  const sweep = Math.sin(a) > 0 ? 1 : 0;
  return `M 250 ${250 - R} A ${rx.toFixed(2)} ${R} 0 0 ${sweep} 250 ${250 + R}`;
}
const meridianAt = (k: number, phase: number) => ((((k / MERIDIANS + phase) % 1) + 1) % 1) * Math.PI - Math.PI / 2;

/**
 * Hero picture: a slowly turning night globe. A plane flies from Dhaka to each destination
 * in turn — Saudi Arabia, Kuwait, Dubai, Malaysia, Singapore, Italy, Greece — and back.
 */
export function GlobeScene({ cities, label }: { cities: GlobeCity[]; label: string }) {
  const reduce = useReduceMotion();
  const [leg, setLeg] = useState(0);
  const planeRef = useRef<SVGGElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const meridianRefs = useRef<(SVGPathElement | null)[]>([]);
  const names = useMemo(() => Object.fromEntries(cities.map((c) => [c.id, c.label])), [cities]);

  const from = TOUR[leg % TOUR.length];
  const to = TOUR[(leg + 1) % TOUR.length];
  const cur = arc(from, to);

  // globe rotation (continuous)
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const phase = ((now - start) / 1000) * 0.035;
      meridianRefs.current.forEach((el, k) => el?.setAttribute("d", meridian(meridianAt(k, phase))));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  // one flight per leg, then hop to the next country
  useEffect(() => {
    const leg0 = arc(TOUR[leg % TOUR.length], TOUR[(leg + 1) % TOUR.length]);
    const place = (t: number) => {
      const b = bezier(t, leg0.p, leg0.c, leg0.q);
      const deg = (Math.atan2(b.dy, b.dx) * 180) / Math.PI;
      planeRef.current?.setAttribute("transform", `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${deg.toFixed(1)})`);
      trailRef.current?.setAttribute("stroke-dashoffset", String(1 - t));
    };
    if (reduce) {
      place(0.55);
      return;
    }
    let raf = 0;
    let timer = 0;
    const dur = 2400;
    const start = performance.now();
    const tick = (now: number) => {
      const x = Math.min(1, (now - start) / dur);
      const t = x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2; // ease in-out
      place(t);
      if (x < 1) raf = requestAnimationFrame(tick);
      else timer = window.setTimeout(() => setLeg((l) => l + 1), 700);
    };
    place(0);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [leg, reduce]);

  return (
    <svg viewBox="0 0 500 500" className="h-auto w-full overflow-visible" role="img" aria-label={label}>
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
        <radialGradient id="g-shade" cx="70%" cy="70%" r="70%">
          <stop offset="0.5" stopColor="#040b22" stopOpacity="0" />
          <stop offset="1" stopColor="#040b22" stopOpacity="0.55" />
        </radialGradient>
        <linearGradient id="g-route" x1="0" x2="1">
          <stop offset="0" stopColor="#f3dc9e" />
          <stop offset="1" stopColor="#f39c1f" />
        </linearGradient>
        <clipPath id="g-clip"><circle cx="250" cy="250" r={R} /></clipPath>
      </defs>

      <circle cx="250" cy="250" r="245" fill="url(#g-glow)" />
      <circle cx="250" cy="250" r={R} fill="url(#g-body)" />

      {/* turning grid */}
      <g clipPath="url(#g-clip)" fill="none" stroke="#8fb3ff" strokeOpacity="0.18">
        {Array.from({ length: MERIDIANS }, (_, k) => (
          <path key={k} ref={(el) => { meridianRefs.current[k] = el; }} d={meridian(meridianAt(k, 0))} />
        ))}
        {[...Array(9)].map((_, i) => (
          <line key={`p${i}`} x1="40" x2="460" y1={90 + i * 40} y2={90 + i * 40} />
        ))}
      </g>
      {/* simplified land: Europe, Arabia, South Asia, South-East Asia */}
      <g clipPath="url(#g-clip)" fill="#3b6cf0" fillOpacity="0.32">
        <path d="M84 118c16-12 40-14 58-6 14 6 30 4 40 14 8 8 2 20-10 24-14 4-26 14-42 14-18 0-30-10-40-22-8-10-14-18-6-24Z" />
        <path d="M168 190c18-10 44-8 62 6 14 11 14 30 30 40 12 8 10 26-2 36-16 13-38 10-52 22-12 10-28 4-34-10-8-18-24-28-26-48-2-20 6-38 22-46Z" />
        <path d="M300 160c22-8 48-2 62 14 10 11 26 10 36 22 9 11 2 26-10 30-14 5-18 20-28 32-8 10-22 8-28-4-6-13-20-18-28-30-10-14-24-26-20-42 2-10 8-18 16-22Z" />
        <path d="M352 270c14-4 26 4 32 14s16 18 22 30c4 10-4 18-14 14-12-4-20-14-30-22-10-8-22-12-22-22 0-8 4-12 12-14Z" fillOpacity="0.22" />
      </g>
      <circle cx="250" cy="250" r={R} fill="url(#g-shade)" />
      <circle cx="250" cy="250" r={R} fill="none" stroke="#8fb3ff" strokeOpacity="0.35" />
      <path d="M118 120 A190 190 0 0 1 300 68" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />

      {/* faint network: Dhaka to every destination */}
      {TOUR.slice(1).map((id) => (
        <path key={id} d={arc("dhaka", id).d} fill="none" stroke="#f3dc9e" strokeOpacity="0.14" strokeWidth="1.2" strokeDasharray="3 5" />
      ))}

      {/* current flight */}
      <path d={cur.d} fill="none" stroke="#f39c1f" strokeOpacity="0.18" strokeWidth="6" strokeLinecap="round" />
      <path ref={trailRef} d={cur.d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1} fill="none" stroke="url(#g-route)" strokeWidth="3" strokeLinecap="round" />

      {/* cities */}
      {TOUR.map((id) => {
        const c = POS[id];
        const hub = id === "dhaka";
        const active = id === from || id === to;
        return (
          <g key={id}>
            <circle cx={c.x} cy={c.y} r={hub ? 16 : 12} fill="#f39c1f" fillOpacity={active ? 0.22 : 0.08}>
              {!reduce && active && <animate attributeName="r" values={hub ? "9;19;9" : "6;15;6"} dur="2.2s" repeatCount="indefinite" />}
            </circle>
            <circle cx={c.x} cy={c.y} r={hub ? 6 : 4.2} fill={active ? "#f39c1f" : "#f3dc9e"} stroke="#fff" strokeWidth={hub ? 2 : 1.5} />
            <text
              x={c.x + c.dx}
              y={c.y + c.dy}
              textAnchor={c.anchor}
              fill="#fff"
              fillOpacity={active ? 1 : 0.7}
              fontSize={hub ? 15 : 12.5}
              fontWeight={hub || active ? 700 : 500}
              style={{ fontFamily: "inherit", transition: "fill-opacity .4s", paintOrder: "stroke" }}
              stroke="#040b22"
              strokeOpacity="0.55"
              strokeWidth="3"
            >
              {names[id] ?? id}
            </text>
          </g>
        );
      })}

      {/* plane */}
      <g ref={planeRef} transform={`translate(${cur.p.x} ${cur.p.y})`}>
        <circle r="13" fill="#f39c1f" fillOpacity="0.18" />
        <path d="M-12 0 L12 0 M0 0 L-6 -9 M0 0 L-6 9 M-11 0 L-14 -4 M-11 0 L-14 4" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      </g>

      {/* orbit ring */}
      <g>
        <ellipse cx="250" cy="250" rx="236" ry="70" fill="none" stroke="#e8c46a" strokeOpacity="0.35" strokeDasharray="2 8" transform="rotate(-18 250 250)">
          {!reduce && <animate attributeName="stroke-dashoffset" values="0;-100" dur="6s" repeatCount="indefinite" />}
        </ellipse>
      </g>
    </svg>
  );
}
