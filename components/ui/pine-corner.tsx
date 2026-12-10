/**
 * New Year corner decoration: fir boughs fanning out of a card corner, with baubles, holly and
 * twinkling lights, drawn as inline SVG. Shown only while <html data-sn-season="ny"> is set (`.sn-ny`).
 * The parent needs `relative overflow-hidden` so the boughs are clipped by the card's rounded corner.
 */

type Corner = "tl" | "tr" | "bl" | "br";

// The SVG is drawn for the top-left corner; the other corners are mirrors of it.
const PLACE: Record<Corner, string> = {
  tl: "left-0 top-0",
  tr: "right-0 top-0 -scale-x-100",
  bl: "bottom-0 left-0 -scale-y-100",
  br: "bottom-0 right-0 rotate-180",
};

/** One bough: a stem from the corner plus paired needles that shorten toward the tip. */
function bough(angle: number, len: number) {
  const a = (angle * Math.PI) / 180;
  const [dx, dy] = [Math.cos(a), Math.sin(a)];
  const rot = (s: number) => [dx * Math.cos(s) - dy * Math.sin(s), dx * Math.sin(s) + dy * Math.cos(s)];
  const [l, r] = [rot(0.8), rot(-0.8)];
  const f = (n: number) => n.toFixed(1);
  let d = `M-4 -4 L${f(dx * len)} ${f(dy * len)}`;
  for (let t = 0.1; t <= 1; t += 0.034) {
    const [px, py] = [dx * len * t, dy * len * t];
    const n = 19 * (1 - t * 0.55);
    d += ` M${f(px)} ${f(py)} l${f(l[0] * n)} ${f(l[1] * n)} M${f(px)} ${f(py)} l${f(r[0] * n)} ${f(r[1] * n)}`;
  }
  return d;
}

// [angle°, length] per layer, back to front: darker greens behind give the cluster depth.
const LAYERS: { color: string; width: number; boughs: [number, number][] }[] = [
  { color: "#0A3F31", width: 2.8, boughs: [[4, 150], [22, 140], [38, 136], [54, 140], [70, 140], [86, 150]] },
  { color: "#0F5A44", width: 2.4, boughs: [[12, 128], [30, 122], [46, 126], [62, 122], [78, 128]] },
  { color: "#1C7A5B", width: 2, boughs: [[18, 100], [36, 96], [54, 100], [72, 96]] },
  { color: "#3AAE82", width: 1.5, boughs: [[28, 72], [46, 68], [64, 72]] },
];

const BAUBLES = [
  { x: 74, y: 40, r: 11, id: "gold" },
  { x: 40, y: 80, r: 9.5, id: "red" },
  { x: 104, y: 22, r: 6.5, id: "cyan" },
] as const;

const LIGHTS = [
  [56, 22, 0], [92, 50, -0.6], [24, 58, -1.2], [62, 70, -1.8], [118, 40, -0.9], [30, 112, -1.5], [84, 88, -0.3],
] as const;

export function PineCorner({ corner = "tl", className = "" }: { corner?: Corner; className?: string }) {
  return (
    <div aria-hidden className={`sn-ny pointer-events-none absolute z-10 h-28 w-28 sm:h-36 sm:w-36 ${PLACE[corner]} ${className}`}>
      <svg viewBox="0 0 180 180" className="h-full w-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.28)]">
        <defs>
          <radialGradient id="sn-pc-gold" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#FFF1B8" />
            <stop offset="0.45" stopColor="#E9B530" />
            <stop offset="1" stopColor="#8A5F0A" />
          </radialGradient>
          <radialGradient id="sn-pc-red" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#FF9AA5" />
            <stop offset="0.45" stopColor="#D8263D" />
            <stop offset="1" stopColor="#6E0B18" />
          </radialGradient>
          <radialGradient id="sn-pc-cyan" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#C8F3FF" />
            <stop offset="0.45" stopColor="#00B4E0" />
            <stop offset="1" stopColor="#035A78" />
          </radialGradient>
          <radialGradient id="sn-pc-glow">
            <stop offset="0" stopColor="#FFF4C2" />
            <stop offset="0.35" stopColor="#FFD86B" stopOpacity="0.9" />
            <stop offset="1" stopColor="#FFD86B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {LAYERS.map(({ color, width, boughs }) => (
          <g key={color} stroke={color} strokeLinecap="round" fill="none">
            {boughs.map(([a, l]) => (
              <path key={a} d={bough(a, l)} strokeWidth={width} />
            ))}
          </g>
        ))}

        {/* holly: two leaves and berries nestled near the corner */}
        <g transform="translate(30 30) rotate(45)">
          <path d="M0 0 C6 -6 14 -6 22 -2 C18 0 20 4 16 4 C14 8 6 6 0 0 Z" fill="#1F8A5E" stroke="#0B4A39" strokeWidth="0.8" />
          <path d="M0 0 C-6 -6 -14 -6 -22 -2 C-18 0 -20 4 -16 4 C-14 8 -6 6 0 0 Z" fill="#17734F" stroke="#0B4A39" strokeWidth="0.8" />
          <circle cx="-3" cy="3" r="4" fill="url(#sn-pc-red)" />
          <circle cx="4" cy="4" r="4" fill="url(#sn-pc-red)" />
          <circle cx="0" cy="-2" r="4" fill="url(#sn-pc-red)" />
        </g>

        {BAUBLES.map(({ x, y, r, id }) => (
          <g key={id}>
            <rect x={x - r * 0.35} y={y - r - 3.5} width={r * 0.7} height="4.5" rx="1" fill="#D9C27A" />
            <circle cx={x} cy={y} r={r} fill={`url(#sn-pc-${id})`} />
            <ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.3} ry={r * 0.2} fill="#fff" opacity="0.6" />
          </g>
        ))}

        {LIGHTS.map(([x, y, d]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill="url(#sn-pc-glow)" className="sn-twinkle" style={{ animationDelay: `${d}s` }} />
        ))}
      </svg>
    </div>
  );
}

/** Boughs on both top corners of a page sheet; hidden on small screens where they would cover headings. */
export function SheetCorners() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden h-48 overflow-hidden rounded-t-[40px] lg:block">
      <PineCorner corner="tl" />
      <PineCorner corner="tr" />
    </div>
  );
}
