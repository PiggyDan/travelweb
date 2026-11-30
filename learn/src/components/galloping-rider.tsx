/**
 * A rider galloping across a low steppe horizon (homepage hero).
 *
 * Pure SVG + CSS: each leg has a thigh and a shin that swing on their own joints in a gallop
 * cycle, the body rises and falls with the stride, and the whole figure crosses the strip.
 * Decorative only (aria-hidden). With "reduce motion" on, the rider stands still mid-strip.
 */

function Leg({ hip, knee, className }: { hip: [number, number]; knee: number; className: string }) {
  const [x, y] = hip;
  return (
    <g className={`rider-leg ${className}`} style={{ transformOrigin: `${x}px ${y}px` }}>
      <path d={`M${x - 2.6} ${y} L${x + 2.6} ${y} L${x + 1.6} ${y + knee} L${x - 1.6} ${y + knee} Z`} />
      <g className="rider-shin" style={{ transformOrigin: `${x}px ${y + knee}px` }}>
        <path d={`M${x - 1.6} ${y + knee} L${x + 1.6} ${y + knee} L${x + 1.1} ${y + knee + 13} L${x - 1.1} ${y + knee + 13} Z`} />
        <rect x={x - 2.2} y={y + knee + 12} width={4.6} height={2.6} rx={0.8} />
      </g>
    </g>
  );
}

export function GallopingRider() {
  return (
    <div className="steppe-strip" aria-hidden>
      <svg className="steppe-hills" viewBox="0 0 1200 60" preserveAspectRatio="none">
        <path d="M0 48 C 120 30, 220 34, 330 42 S 560 26, 700 38 S 940 28, 1060 40 S 1160 36, 1200 34 L1200 60 L0 60 Z" />
      </svg>
      <div className="steppe-horizon" />
      <div className="rider-track">
        <svg className="rider" viewBox="0 0 130 96">
          <g className="rider-body">
            {/* far legs (behind the body, lighter) */}
            <g className="rider-far">
              <Leg hip={[86, 52]} knee={14} className="leg-front-far" />
              <Leg hip={[38, 52]} knee={14} className="leg-hind-far" />
            </g>
            {/* tail */}
            <path className="rider-tail" d="M30 41 C 18 40, 10 48, 6 60 C 14 54, 20 51, 28 50 Z" />
            {/* horse: body, neck, head */}
            <path d="M30 42 C 34 34, 52 33, 66 35 C 76 36, 84 34, 90 30 L 100 16 C 103 12, 108 12, 112 16 L 120 26 C 121 29, 119 31, 116 30 L 108 27 C 104 34, 98 42, 94 50 C 90 57, 80 58, 70 57 L 46 57 C 36 57, 30 52, 30 42 Z" />
            <path d="M101 13 L 104 6 L 106 13 Z" />
            {/* mane */}
            <path className="rider-mane" d="M92 30 C 94 24, 98 18, 102 14 L 104 17 C 100 21, 97 27, 95 32 Z" />
            {/* near legs */}
            <Leg hip={[82, 52]} knee={14} className="leg-front" />
            <Leg hip={[42, 52]} knee={14} className="leg-hind" />
            {/* rider: leg, torso leaning into the gallop, arms to the reins, hat */}
            <path d="M58 37 C 60 42, 62 47, 66 50 L 70 49 C 67 45, 65 41, 64 36 Z" />
            <path d="M54 37 C 55 30, 60 22, 67 17 L 72 21 C 67 26, 63 32, 62 38 Z" />
            <path d="M68 22 C 74 25, 80 28, 88 30 L 87 33 C 80 31, 73 29, 66 26 Z" />
            <circle cx={70.5} cy={13.5} r={4.4} />
            <path d="M64 11 C 66 6, 74 5, 78 9 L 79 11 C 74 10, 69 10, 64 12 Z" />
            <path className="rider-scarf" d="M66 18 C 60 18, 54 20, 49 24 C 55 22, 60 21, 66 21 Z" />
          </g>
        </svg>
        <span className="rider-dust" />
      </div>
    </div>
  );
}
