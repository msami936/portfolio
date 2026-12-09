/**
 * Muhammad Sami — logo mark.
 *
 * A geometric "orbit": a solid core with an orbit split into two arcs and a
 * satellite node travelling through the gap, set on an ember gradient tile.
 * Core = the system; satellite = an agent working around it. Abstract on
 * purpose, in the spirit of modern product marks. The orbit draws in on load
 * and turns on hover (see globals.css).
 */

const C = 16; // centre on a 32×32 grid
const R = 8.4; // orbit radius

function arc(fromDeg: number, toDeg: number) {
  const p = (d: number) => {
    const a = (d * Math.PI) / 180;
    return `${(C + R * Math.cos(a)).toFixed(2)} ${(C + R * Math.sin(a)).toFixed(2)}`;
  };
  const large = Math.abs(toDeg - fromDeg) > 180 ? 1 : 0;
  return `M ${p(fromDeg)} A ${R} ${R} 0 ${large} 1 ${p(toDeg)}`;
}

/** Orbit geometry, shared with app/icon.svg and the OG image. */
export const LOGO_ARCS = [arc(-160, -28), arc(28, 160)] as const;
export const LOGO_SATELLITE = [C + R, C] as const; // sits in the right-hand gap

export function LogoMark({ className = "", title, id = "logo" }: { className?: string; title?: string; id?: string }) {
  // Gradient ids must be unique per instance: a gradient defined inside a
  // hidden (display:none) SVG does not paint when referenced elsewhere.
  const tile = `${id}-tile`;
  const sheen = `${id}-sheen`;
  return (
    <svg
      viewBox="0 0 32 32"
      className={`logo-mark ${className}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="none"
    >
      <defs>
        <linearGradient id={tile} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffa36b" />
          <stop offset="0.55" stopColor="#ff7a3d" />
          <stop offset="1" stopColor="#d9481a" />
        </linearGradient>
        <linearGradient id={sheen} x1="16" y1="0" x2="16" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill={`url(#${tile})`} />
      <rect x="0.5" y="0.5" width="31" height="31" rx="8.5" fill={`url(#${sheen})`} stroke="#fff" strokeOpacity="0.18" />
      <g className="logo-orbit">
        {LOGO_ARCS.map((d) => (
          <path key={d} className="logo-arc" d={d} pathLength={100} stroke="#fff" strokeWidth={2.6} strokeLinecap="round" />
        ))}
        <circle className="logo-sat" cx={LOGO_SATELLITE[0]} cy={LOGO_SATELLITE[1]} r={2} fill="#fff" />
      </g>
      <circle className="logo-core" cx={C} cy={C} r={3.4} fill="#fff" />
    </svg>
  );
}

/** Mark + wordmark lockup. */
export function Logo({ className = "", showName = true, id = "logo" }: { className?: string; showName?: boolean; id?: string }) {
  return (
    <span className={`logo inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark id={id} className="size-8 shrink-0 drop-shadow-[0_4px_14px_rgb(255_122_61/0.35)]" />
      {showName && (
        <span className="flex flex-col leading-none">
          <span className="whitespace-nowrap text-[0.92rem] font-semibold tracking-[-0.025em] text-paper">Muhammad Sami</span>
          <span className="mt-1 whitespace-nowrap font-mono text-[0.58rem] uppercase tracking-[0.18em] text-paper-mute">
            Software · AI Engineer
          </span>
        </span>
      )}
    </span>
  );
}
