import { useId } from "react";

/**
 * Top-down airliner silhouette, nose up. Shaded with a soft gradient so it
 * reads as a lit object over the clouds rather than a flat icon.
 */
export function Plane({ className, lights = false }: { className?: string; lights?: boolean }) {
  const id = useId();
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className}>
      <defs>
        <linearGradient id={`${id}-body`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#cfd8e3" />
          <stop offset="0.45" stopColor="#fdfbf7" />
          <stop offset="0.55" stopColor="#fdfbf7" />
          <stop offset="1" stopColor="#b9c6d5" />
        </linearGradient>
        <linearGradient id={`${id}-wing`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f8f4ec" />
          <stop offset="1" stopColor="#c7d1dd" />
        </linearGradient>
      </defs>
      {/* Wings and tailplane */}
      <path d="M45.5 37 L7 57.5 L7 61 L45.5 52 Z M54.5 37 L93 57.5 L93 61 L54.5 52 Z" fill={`url(#${id}-wing)`} />
      <path d="M46 78 L33 88 L33 91 L47 87.5 Z M54 78 L67 88 L67 91 L53 87.5 Z" fill={`url(#${id}-wing)`} />
      {/* Engines */}
      <rect x="27.5" y="45" width="4.2" height="9" rx="2" fill="#aab8c8" />
      <rect x="68.3" y="45" width="4.2" height="9" rx="2" fill="#aab8c8" />
      {/* Fuselage */}
      <path
        d="M50 2 C53.2 2 54.6 7 54.6 13 L54.6 80 C54.6 86 52.6 93 50 96 C47.4 93 45.4 86 45.4 80 L45.4 13 C45.4 7 46.8 2 50 2 Z"
        fill={`url(#${id}-body)`}
      />
      {/* Cockpit glass and a copper livery stripe on the tail */}
      <path d="M48 8.5 Q50 6.5 52 8.5 L51.6 11 Q50 10.2 48.4 11 Z" fill="#223a56" opacity="0.8" />
      <path d="M49.2 82 L50.8 82 L50.6 92 L49.4 92 Z" fill="#b7793f" />
      {lights && (
        <g className="plane-lights">
          {/* Navigation lights: red to port, green to starboard; landing lights on the wing roots. */}
          <circle cx="7.6" cy="59" r="1.6" fill="#ff5a4e" />
          <circle cx="92.4" cy="59" r="1.6" fill="#5cff9d" />
          <circle cx="44" cy="40" r="1.4" fill="#fffbe8" />
          <circle cx="56" cy="40" r="1.4" fill="#fffbe8" />
        </g>
      )}
    </svg>
  );
}
