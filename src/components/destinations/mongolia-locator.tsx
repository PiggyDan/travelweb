import { MONGOLIA_OUTLINE } from "@/data/mongolia-outline";
import { cn } from "@/lib/utils";

const { width, height, bounds, lonScale, path } = MONGOLIA_OUTLINE;
const scale = width / ((bounds.east - bounds.west) * lonScale);

function project(lat: number, lon: number) {
  return { x: (lon - bounds.west) * lonScale * scale, y: (bounds.north - lat) * scale };
}

/** Ulaanbaatar, drawn on every locator for orientation. */
const CAPITAL = { lat: 47.92, lon: 106.92 };

interface MongoliaLocatorProps {
  /** The destination being shown. */
  pin: { lat: number; lon: number };
  /** Other destinations, drawn faintly. */
  others?: { lat: number; lon: number }[];
  label: string;
  capitalLabel?: string;
  className?: string;
}

/** Small map of Mongolia with the destination pinned, Ulaanbaatar for reference. Static SVG. */
export function MongoliaLocator({ pin, others = [], label, capitalLabel = "Ulaanbaatar", className }: MongoliaLocatorProps) {
  const here = project(pin.lat, pin.lon);
  const capital = project(CAPITAL.lat, CAPITAL.lon);
  return (
    <svg viewBox={`-20 -20 ${width + 40} ${height + 40}`} role="img" aria-label={label} className={cn("h-auto w-full", className)}>
      <path d={path} fill="currentColor" fillOpacity={0.08} stroke="currentColor" strokeOpacity={0.45} strokeWidth={2} strokeLinejoin="round" />
      {others.map((o) => {
        const p = project(o.lat, o.lon);
        return <circle key={`${o.lat},${o.lon}`} cx={p.x} cy={p.y} r={6} fill="currentColor" fillOpacity={0.3} />;
      })}
      <line x1={capital.x} y1={capital.y} x2={here.x} y2={here.y} stroke="var(--dest-accent, #d19a62)" strokeWidth={2} strokeDasharray="6 8" />
      <circle cx={capital.x} cy={capital.y} r={7} fill="none" stroke="currentColor" strokeWidth={2.5} />
      <text x={capital.x + 14} y={capital.y + 26} fill="currentColor" fillOpacity={0.7} fontSize={26} fontWeight={600} letterSpacing={2}>
        {capitalLabel.toUpperCase()}
      </text>
      <circle cx={here.x} cy={here.y} r={26} fill="var(--dest-accent, #d19a62)" fillOpacity={0.2} />
      <circle cx={here.x} cy={here.y} r={10} fill="var(--dest-accent, #d19a62)" />
    </svg>
  );
}
