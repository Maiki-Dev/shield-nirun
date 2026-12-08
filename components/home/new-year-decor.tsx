/**
 * New Year hero decorations: fir trees and hanging baubles drawn as inline SVG.
 * No images, no client JS: rendered once into the static page and shown only while
 * <html data-sn-season="ny"> is set (see NEW_YEAR in lib/content/site). Brand colours stay as they are;
 * the festive gold/red only appear on the ornaments themselves.
 */

const BAUBLES = [
  // left %, string length px, radius, colour, sway delay s
  { x: 7, len: 70, r: 11, c: "rgb(var(--ny-gold))", d: 0 },
  { x: 15, len: 120, r: 8, c: "#00C2FF", d: -1.2 },
  { x: 23, len: 46, r: 7, c: "rgb(var(--ny-red))", d: -2.1 },
  { x: 77, len: 54, r: 7, c: "#00C2FF", d: -0.6 },
  { x: 85, len: 110, r: 10, c: "rgb(var(--ny-gold))", d: -1.7 },
  { x: 93, len: 64, r: 8, c: "rgb(var(--ny-red))", d: -2.6 },
];

function Bauble({ len, r, c }: { len: number; r: number; c: string }) {
  const h = len + r * 2 + 6;
  return (
    <svg width={r * 2 + 4} height={h} viewBox={`0 0 ${r * 2 + 4} ${h}`} className="block">
      <line x1={r + 2} y1="0" x2={r + 2} y2={len} stroke="rgb(255 255 255 / 0.25)" strokeWidth="1" />
      <rect x={r - 1} y={len} width="6" height="5" rx="1" fill="#CBD5E1" />
      <circle cx={r + 2} cy={len + 5 + r} r={r} fill={c} />
      <circle cx={r + 2 - r * 0.35} cy={len + 5 + r * 0.6} r={r * 0.28} fill="#fff" opacity="0.55" />
    </svg>
  );
}

function FirTree({ className }: { className?: string }) {
  // three tiers, a gold star and a few cyan/gold/white lights that twinkle
  const lights = [
    [50, 52, "#00C2FF"], [38, 78, "rgb(var(--ny-gold))"], [62, 84, "#fff"],
    [30, 112, "#00C2FF"], [55, 118, "rgb(var(--ny-gold))"], [72, 108, "rgb(var(--ny-red))"],
    [22, 146, "#fff"], [45, 150, "rgb(var(--ny-red))"], [68, 154, "#00C2FF"], [82, 142, "rgb(var(--ny-gold))"],
  ] as const;
  return (
    <svg viewBox="0 0 100 190" className={className} aria-hidden>
      <rect x="44" y="164" width="12" height="22" rx="2" fill="#3B2A1E" />
      <path d="M50 22 L78 74 H22 Z" fill="#0E5A45" />
      <path d="M50 46 L86 116 H14 Z" fill="#0B4A39" />
      <path d="M50 80 L94 166 H6 Z" fill="#093D2F" />
      {/* garland swoops in brand cyan */}
      <path d="M28 70 Q50 82 74 66 M20 110 Q50 126 82 104 M12 160 Q50 176 90 154" fill="none" stroke="#00C2FF" strokeOpacity="0.45" strokeWidth="1.5" />
      {lights.map(([x, y, c], i) => (
        <circle key={i} cx={x} cy={y} r="2.6" fill={c} className="sn-twinkle" style={{ animationDelay: `${-(i * 0.37) % 2.4}s` }} />
      ))}
      <path
        d="M50 6 l3.5 7.2 7.9 1.1 -5.7 5.6 1.4 7.9 -7.1 -3.8 -7.1 3.8 1.4 -7.9 -5.7 -5.6 7.9 -1.1 Z"
        fill="rgb(var(--ny-gold))"
      />
    </svg>
  );
}

export function NewYearDecor() {
  return (
    <div aria-hidden className="sn-ny pointer-events-none absolute inset-0 overflow-hidden">
      {/* hanging baubles along the top edge, under the navbar */}
      <div className="absolute inset-x-0 top-20 hidden sm:block">
        {BAUBLES.map((b, i) => (
          <div key={i} className="sn-sway absolute top-0" style={{ left: `${b.x}%`, animationDelay: `${b.d}s` }}>
            <Bauble len={b.len} r={b.r} c={b.c} />
          </div>
        ))}
      </div>
      {/* fir trees in the lower corners, kept clear of the centred hero copy */}
      <FirTree className="absolute bottom-16 left-[2%] h-28 w-auto opacity-90 md:h-56 lg:left-[5%] lg:h-72" />
      <FirTree className="absolute bottom-16 right-[3%] hidden h-32 w-auto opacity-75 md:block md:h-44 lg:right-[7%] lg:h-52" />
    </div>
  );
}
