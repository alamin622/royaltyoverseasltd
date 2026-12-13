/** Deterministic twinkling star field (same on server and client). */
export function Stars({ count = 60, className }: { count?: number; className?: string }) {
  let seed = 20271;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const stars = Array.from({ length: count }, () => {
    const size = rand();
    return { x: rand() * 100, y: rand() * 100, s: size > 0.9 ? 3 : size > 0.55 ? 2 : 1, d: 3 + rand() * 5, delay: rand() * 5 };
  });
  return (
    <div aria-hidden className={className}>
      {stars.map((s, i) => (
        <span
          key={i}
          className="star"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, ["--d" as string]: `${s.d}s`, ["--delay" as string]: `${s.delay}s` }}
        />
      ))}
    </div>
  );
}
