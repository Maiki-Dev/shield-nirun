/**
 * New Year gift ribbon: a satin band across a card corner with a 3D bow, drawn as inline SVG.
 * Shown only while <html data-sn-season="ny"> is set (`.sn-ny`). The parent needs `relative overflow-hidden`
 * so the band is clipped by the card's rounded corner.
 */

type Corner = "tl" | "tr" | "bl" | "br";

// The SVG is drawn for the top-left corner; the other corners are mirrors of it.
const PLACE: Record<Corner, string> = {
  tl: "left-0 top-0",
  tr: "right-0 top-0 -scale-x-100",
  bl: "bottom-0 left-0 -scale-y-100",
  br: "bottom-0 right-0 rotate-180",
};

export function GiftRibbon({ corner = "tl", className = "" }: { corner?: Corner; className?: string }) {
  return (
    <div aria-hidden className={`sn-ny pointer-events-none absolute z-10 h-24 w-24 sm:h-28 sm:w-28 ${PLACE[corner]} ${className}`}>
      <svg viewBox="0 0 160 160" className="h-full w-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.28)]">
        <defs>
          {/* satin shading across the band: dark edges, bright centre */}
          <linearGradient id="sn-gr-band" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0.38" stopColor="#8E1424" />
            <stop offset="0.47" stopColor="#E0263F" />
            <stop offset="0.5" stopColor="#FF7A88" />
            <stop offset="0.54" stopColor="#E0263F" />
            <stop offset="0.64" stopColor="#8E1424" />
          </linearGradient>
          <radialGradient id="sn-gr-loop" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#FF8C98" />
            <stop offset="0.45" stopColor="#E0263F" />
            <stop offset="1" stopColor="#7A0F1E" />
          </radialGradient>
          <linearGradient id="sn-gr-tail" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#9E1729" />
            <stop offset="0.5" stopColor="#E83A51" />
            <stop offset="1" stopColor="#9E1729" />
          </linearGradient>
          <radialGradient id="sn-gr-knot" cx="0.35" cy="0.35" r="0.75">
            <stop offset="0" stopColor="#FFB0B9" />
            <stop offset="0.5" stopColor="#E0263F" />
            <stop offset="1" stopColor="#7A0F1E" />
          </radialGradient>
        </defs>

        {/* band with thin gold edges */}
        <path d="M0 96 L96 0 H126 L0 126 Z" fill="url(#sn-gr-band)" />
        <path d="M0 96 L96 0 M126 0 L0 126" stroke="#F5C451" strokeWidth="2" opacity="0.9" />

        {/* bow, drawn along the band direction */}
        <g transform="translate(58 58) rotate(-45) scale(1.2)">
          <g className="sn-tail" style={{ animationDelay: "-0.8s" }}>
            <path d="M-3 4 C-8 18 -12 30 -18 44 L-10 40 L-6 48 C-2 34 1 20 2 6 Z" fill="url(#sn-gr-tail)" />
          </g>
          <g className="sn-tail">
            <path d="M3 4 C8 18 13 28 20 40 L11 38 L9 47 C5 33 1 20 -2 6 Z" fill="url(#sn-gr-tail)" />
          </g>
          <path d="M0 0 C-14 -24 -46 -22 -44 0 C-42 20 -14 16 0 0 Z" fill="url(#sn-gr-loop)" />
          <path d="M0 0 C14 -24 46 -22 44 0 C42 20 14 16 0 0 Z" fill="url(#sn-gr-loop)" />
          {/* inner folds give the loops depth */}
          <path d="M-4 0 C-14 -12 -32 -12 -32 -1 C-30 8 -14 6 -4 0 Z" fill="#7A0F1E" opacity="0.45" />
          <path d="M4 0 C14 -12 32 -12 32 -1 C30 8 14 6 4 0 Z" fill="#7A0F1E" opacity="0.45" />
          <path d="M-38 -10 C-30 -18 -18 -16 -10 -8" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.45" />
          <path d="M38 -10 C30 -18 18 -16 10 -8" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.3" />
          <ellipse cx="0" cy="0" rx="9" ry="8" fill="url(#sn-gr-knot)" stroke="#F5C451" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

/** Ribbons on both top corners of a page sheet; hidden on small screens where they would cover headings. */
export function SheetRibbons() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden h-40 overflow-hidden rounded-t-[40px] lg:block">
      <GiftRibbon corner="tl" />
      <GiftRibbon corner="tr" />
    </div>
  );
}
