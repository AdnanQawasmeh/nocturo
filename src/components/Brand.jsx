// Brand primitives: the crescent-play mark, wordmark, and moon-phase avatars.

export function Mark({ size = 28, moon = "#E6EAF8", play = "#FFB347", className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <path d="M21 4a16 16 0 1 0 11.4 27.3A12.5 12.5 0 0 1 21 4z" fill={moon} />
      <path d="M17.5 14.5l9.5 5.5-9.5 5.5z" fill={play} />
    </svg>
  );
}

export function Logo({ className = "", size = 28 }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark size={size} />
      <span className="font-display font-extrabold tracking-[0.18em] text-[1.45em] leading-none">NOCTURO</span>
    </span>
  );
}

// phase: 0 (new) → 1 (full). Draws the lit part of the moon with two arcs.
export function MoonAvatar({ phase = 0.5, tint = "#E6EAF8", size = 40 }) {
  const r = 16;
  const k = Math.cos(Math.PI * phase); // 1 at new, -1 at full
  const rx = Math.abs(k) * r;
  const sweep = k > 0 ? 0 : 1;
  const d = `M20 4 A${r} ${r} 0 0 1 20 36 A${rx} ${r} 0 0 ${sweep} 20 4z`;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r={r} fill="#232A58" />
      {phase > 0.02 && <path d={d} fill={tint} />}
    </svg>
  );
}
