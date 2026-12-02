/**
 * Sector illustrations for "Хаана ашиглагдах вэ?" — isometric 3D dioramas drawn as plain SVG.
 * Every solid is a true isometric box (top + two lit side faces), so the scenes read as small
 * physical models rather than glowing "AI" graphics, and they stay tiny (no 3D library, no images).
 * Motion is deliberately minimal and natural (car + barrier, people at turnstiles, a hovering drone,
 * status LEDs), CSS transform/opacity only, and it stops for prefers-reduced-motion.
 */
import type { ReactNode } from "react";

export type SceneVariant = "residential" | "office" | "retail";

/* ---------------------------------------------------------------- isometric projection */

const S = 6; // px per world unit
const OX = 320; // screen x of world origin
const OY = 150; // screen y of world origin
const K = 0.866 * S; // cos 30°

type Pt = [number, number];
const P = (x: number, y: number, z = 0): Pt => [OX + (x - y) * K, OY + (x + y) * (S / 2) - z * S];
const pts = (...p: Pt[]) => p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
/** Screen offset for moving `dx` units along +x and `dy` along +y. */
const shift = (dx: number, dy: number) => [((dx - dy) * K).toFixed(1), ((dx + dy) * (S / 2)).toFixed(1)];

type Shade = { top: string; left: string; right: string };
const CONCRETE: Shade = { top: "#F6F8FB", left: "#DCE4EC", right: "#C5D1DD" };
const SLAB: Shade = { top: "#E7EDF3", left: "#C9D3DE", right: "#B2BFCC" };
const ASPHALT: Shade = { top: "#5C6776", left: "#4A5462", right: "#3F4855" };
const GLASS: Shade = { top: "#E4EEF6", left: "#86B8D6", right: "#5F98BD" };
const DARK: Shade = { top: "#4B5563", left: "#374151", right: "#2B3340" };
const LAWN: Shade = { top: "#CFE3C6", left: "#B7CFAE", right: "#A5C09B" };

/** Isometric box: top face + the two faces that face the viewer (y = y+d, x = x+w). */
function Box({ x, y, z = 0, w, d, h, c, children }: { x: number; y: number; z?: number; w: number; d: number; h: number; c: Shade; children?: ReactNode }) {
  return (
    <g>
      <polygon points={pts(P(x, y + d, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x, y + d, z))} fill={c.left} />
      <polygon points={pts(P(x + w, y, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x + w, y, z))} fill={c.right} />
      <polygon points={pts(P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h))} fill={c.top} />
      {children}
    </g>
  );
}

/** Rectangle lying on the front-left face (y = fy), from x..x+w, z..z+h. */
const OnLeft = ({ fy, x, z, w, h, fill, className, delay }: { fy: number; x: number; z: number; w: number; h: number; fill: string; className?: string; delay?: number }) => (
  <polygon points={pts(P(x, fy, z + h), P(x + w, fy, z + h), P(x + w, fy, z), P(x, fy, z))} fill={fill} className={className} style={delay !== undefined ? { animationDelay: `${delay}s` } : undefined} />
);
/** Rectangle lying on the front-right face (x = fx), from y..y+d, z..z+h. */
const OnRight = ({ fx, y, z, d, h, fill, className, delay }: { fx: number; y: number; z: number; d: number; h: number; fill: string; className?: string; delay?: number }) => (
  <polygon points={pts(P(fx, y, z + h), P(fx, y + d, z + h), P(fx, y + d, z), P(fx, y, z))} fill={fill} className={className} style={delay !== undefined ? { animationDelay: `${delay}s` } : undefined} />
);
/** Flat quad on the ground / a top face. */
const Flat = ({ x, y, z = 0, w, d, fill, opacity }: { x: number; y: number; z?: number; w: number; d: number; fill: string; opacity?: number }) => (
  <polygon points={pts(P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z))} fill={fill} opacity={opacity} />
);

/** Window grid on both visible faces of a building. */
function Windows({ x, y, w, d, h, rows, glass = "#9CC7DE", lit = "#FDE68A", seed = 1 }: { x: number; y: number; w: number; d: number; h: number; rows: number; glass?: string; lit?: string; seed?: number }) {
  const out: ReactNode[] = [];
  const rowH = h / rows;
  for (let r = 0; r < rows; r++) {
    const z = r * rowH + rowH * 0.3;
    for (let i = 0; i < Math.floor(w / 2); i++) {
      const on = (r * 5 + i * 3 + seed) % 11 === 0;
      out.push(<OnLeft key={`l${r}-${i}`} fy={y + d} x={x + 0.6 + i * 2} z={z} w={1.1} h={rowH * 0.45} fill={on ? lit : glass} />);
    }
    for (let i = 0; i < Math.floor(d / 2); i++) {
      const on = (r * 3 + i * 7 + seed) % 13 === 0;
      out.push(<OnRight key={`r${r}-${i}`} fx={x + w} y={y + 0.6 + i * 2} z={z} d={1.1} h={rowH * 0.45} fill={on ? lit : "#7FB0CC"} />);
    }
  }
  return <>{out}</>;
}

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const [bx, by] = P(x, y, 0);
  return (
    <g>
      <ellipse cx={bx} cy={by} rx={7 * s} ry={3.5 * s} fill="rgba(15,23,42,0.12)" />
      <rect x={bx - 1.3} y={by - 10 * s} width={2.6} height={10 * s} fill="#8B6B4E" />
      <circle cx={bx} cy={by - 15 * s} r={8 * s} fill="#79AE86" />
      <circle cx={bx - 3 * s} cy={by - 13 * s} r={5 * s} fill="#6A9F78" />
      <circle cx={bx + 2.5 * s} cy={by - 18 * s} r={4 * s} fill="#8DBE98" />
    </g>
  );
}

/** Car facing +x: body, narrower glass cabin with a B-pillar, four-wheel stance, head/tail lights. */
function Car({ x, y, color }: { x: number; y: number; color: Shade }) {
  const L = 4.4, W = 2.1;
  const wheel = (wx: number) => {
    const [cx, cy] = P(x + wx, y + W, 0.42);
    return (
      <g key={wx}>
        <ellipse cx={cx} cy={cy} rx={2.7} ry={2.9} fill="#1F2937" />
        <ellipse cx={cx} cy={cy} rx={1.2} ry={1.3} fill="#9AA6B4" />
      </g>
    );
  };
  const farWheel = (wx: number) => {
    const [cx, cy] = P(x + wx, y + 0.15, 0.42);
    return <ellipse key={`f${wx}`} cx={cx} cy={cy} rx={2.4} ry={2.6} fill="#111827" />;
  };
  return (
    <g>
      <Flat x={x - 0.35} y={y - 0.1} w={L + 0.7} d={W + 0.5} fill="rgba(15,23,42,0.18)" />
      {farWheel(0.95)}
      {farWheel(3.45)}
      {/* lower body */}
      <Box x={x} y={y} z={0.38} w={L} d={W} h={0.82} c={color} />
      {/* bumper line + door seam + side trim */}
      <OnLeft fy={y + W} x={x + 0.1} z={0.5} w={L - 0.2} h={0.08} fill="rgba(15,23,42,0.22)" />
      <OnLeft fy={y + W} x={x + 2.15} z={0.55} w={0.05} h={0.6} fill="rgba(15,23,42,0.25)" />
      {/* glass cabin */}
      <Box x={x + 1.05} y={y + 0.12} z={1.2} w={2.35} d={W - 0.24} h={0.78} c={{ top: color.top, left: "#9FC9DF", right: "#83B5D0" }} />
      <OnLeft fy={y + W - 0.12} x={x + 2.12} z={1.2} w={0.16} h={0.78} fill={color.left} />
      <Flat x={x + 1.05} y={y + 0.12} z={1.98} w={2.35} d={W - 0.24} fill={color.top} />
      {/* lights: head (front face, x+L), tail (rear of the near side) */}
      <OnRight fx={x + L} y={y + 0.2} z={0.75} d={0.45} h={0.22} fill="#FEF3C7" />
      <OnRight fx={x + L} y={y + W - 0.65} z={0.75} d={0.45} h={0.22} fill="#FEF3C7" />
      <OnRight fx={x + L} y={y + 0.8} z={0.48} d={0.5} h={0.14} fill="#1F2937" />
      <OnLeft fy={y + W} x={x + 0.04} z={0.78} w={0.32} h={0.22} fill="#EF4444" />
      {wheel(0.95)}
      {wheel(3.45)}
    </g>
  );
}

/** Walking figure: legs step alternately (ss-step), arms swing opposite. */
function Person({ x, y, tone }: { x: number; y: number; tone: string }) {
  const [bx, by] = P(x, y, 0);
  return (
    <g>
      <ellipse cx={bx} cy={by} rx={3.8} ry={1.7} fill="rgba(15,23,42,0.18)" />
      <rect x={bx - 2.1} y={by - 7} width={1.8} height={6.6} rx={0.9} fill="#334155" className="ss-step" />
      <rect x={bx + 0.3} y={by - 7} width={1.8} height={6.6} rx={0.9} fill="#1E293B" className="ss-step ss-step-b" />
      <rect x={bx - 3.6} y={by - 13.4} width={1.3} height={6} rx={0.65} fill={tone} opacity={0.85} className="ss-step ss-step-b" />
      <rect x={bx + 2.3} y={by - 13.4} width={1.3} height={6} rx={0.65} fill={tone} opacity={0.85} className="ss-step" />
      <rect x={bx - 2.7} y={by - 14} width={5.4} height={7.6} rx={2.2} fill={tone} />
      <circle cx={bx} cy={by - 16.6} r={2.5} fill="#E8C9A8" />
      <path d={`M${bx - 2.5},${by - 16.8} a2.5,2.5 0 0 1 5,0 q-2.5,-1 -5,0 z`} fill="#3F2E23" />
    </g>
  );
}

/** Camera on a pole, with a blinking status LED. */
function CameraPole({ x, y, h = 7, face = "left" }: { x: number; y: number; h?: number; face?: "left" | "right" }) {
  const [bx, by] = P(x, y, 0);
  const [tx, ty] = P(x, y, h);
  const dx = face === "left" ? -1 : 1;
  return (
    <g>
      <line x1={bx} y1={by} x2={tx} y2={ty} stroke="#64748B" strokeWidth={2} />
      <rect x={tx + (dx < 0 ? -9 : 0)} y={ty - 3} width={9} height={6} rx={1.5} fill="#2B3440" />
      <circle cx={tx + dx * 7.5} cy={ty} r={1.3} fill="#00C2FF" className="ss-led" />
    </g>
  );
}

/** Small quadcopter hovering (bobs gently and drifts). */
function Drone({ x, y, z, delay = 0 }: { x: number; y: number; z: number; delay?: number }) {
  const [cx, cy] = P(x, y, z);
  const [gx, gy] = P(x, y, 0);
  return (
    <g>
      <ellipse cx={gx} cy={gy} rx={8} ry={3} fill="rgba(15,23,42,0.08)" className="ss-drift" style={{ animationDelay: `${delay}s` }} />
      <g className="ss-drone" style={{ animationDelay: `${delay}s` }}>
        <g className="ss-drift" style={{ animationDelay: `${delay}s` }}>
          <line x1={cx - 9} y1={cy - 1} x2={cx + 9} y2={cy + 1} stroke="#475569" strokeWidth={1.6} />
          <line x1={cx - 9} y1={cy + 1} x2={cx + 9} y2={cy - 1} stroke="#475569" strokeWidth={1.6} />
          {[[-9, -1], [9, 1], [-9, 1], [9, -1]].map(([ox, oy], i) => (
            <ellipse key={i} cx={cx + ox} cy={cy + oy - 1.5} rx={4.6} ry={1.3} fill="#94A3B8" opacity={0.75} />
          ))}
          <rect x={cx - 4} y={cy - 2.5} width={8} height={5} rx={2} fill="#E2E8F0" stroke="#94A3B8" strokeWidth={0.6} />
          <circle cx={cx} cy={cy + 3.2} r={1.2} fill="#00C2FF" className="ss-led" />
        </g>
      </g>
    </g>
  );
}

/** Floating ground slab (the diorama base). */
const Slab = () => <Box x={0} y={0} z={-2} w={36} d={36} h={2} c={SLAB} />;

/** Road along x near the front-left edge, with lane dashes. */
function Road({ y = 29, d = 6 }: { y?: number; d?: number }) {
  return (
    <>
      <Flat x={0} y={y} w={36} d={d} fill={ASPHALT.top} />
      {Array.from({ length: 9 }, (_, i) => <Flat key={i} x={1 + i * 4} y={y + d / 2 - 0.15} w={2} d={0.3} fill="#E2E8F0" opacity={0.8} />)}
    </>
  );
}

/** Gate: booth + barrier arm (lifts on `ss-arm`) across the road at x = gx. */
function Gate({ gx, y = 29, d = 6, delay = 0 }: { gx: number; y?: number; d?: number; delay?: number }) {
  const pivot = P(gx + 0.5, y - 0.2, 2.6);
  const end = P(gx + 0.5, y + d - 0.3, 2.6);
  return (
    <g>
      <Box x={gx - 0.6} y={y - 2.6} w={2} d={2.2} h={3.2} c={CONCRETE}>
        <OnLeft fy={y - 0.4} x={gx - 0.3} z={1.6} w={1.4} h={1} fill="#9CC7DE" />
      </Box>
      <Box x={gx - 0.6} y={y - 2.6} z={3.2} w={2} d={2.2} h={0.35} c={{ top: "#00B4D8", left: "#0096B7", right: "#007F9C" }} />
      <g className="ss-arm" style={{ transformOrigin: `${pivot[0]}px ${pivot[1]}px`, animationDelay: `${delay}s` }}>
        <line x1={pivot[0]} y1={pivot[1]} x2={end[0]} y2={end[1]} stroke="#F8FAFC" strokeWidth={3.2} strokeLinecap="round" />
        <line x1={pivot[0]} y1={pivot[1]} x2={end[0]} y2={end[1]} stroke="#DC2626" strokeWidth={3.2} strokeDasharray="5 6" strokeLinecap="butt" />
      </g>
    </g>
  );
}

/** A car that drives along the road, stops at the gate, then continues (`ss-car`). */
function MovingCar({ y, color, from, stop, to, delay = 0 }: { y: number; color: Shade; from: number; stop: number; to: number; delay?: number }) {
  const [sx, sy] = shift(stop - from, 0);
  const [ex, ey] = shift(to - from, 0);
  return (
    <g className="ss-car" style={{ ["--sx" as string]: `${sx}px`, ["--sy" as string]: `${sy}px`, ["--ex" as string]: `${ex}px`, ["--ey" as string]: `${ey}px`, animationDelay: `${delay}s` }}>
      <Car x={from} y={y} color={color} />
    </g>
  );
}

const CAR_WHITE: Shade = { top: "#F8FAFC", left: "#E2E8F0", right: "#CBD5E1" };
const CAR_BLUE: Shade = { top: "#4F86B8", left: "#3B6E9C", right: "#2F5B82" };
const CAR_DARK: Shade = { top: "#4B5A6C", left: "#3A4757", right: "#2E3946" };
const CAR_RED: Shade = { top: "#C45A4A", left: "#A9473A", right: "#8F3B31" };

/* ---------------------------------------------------------------- scenes */

function Residential() {
  return (
    <>
      <Slab />
      <Flat x={2} y={18} w={14} d={9} fill={LAWN.top} />
      <Flat x={24} y={3} w={10} d={8} fill={LAWN.top} />
      <Road />
      {/* parking bays */}
      {[0, 1, 2].map((i) => <Flat key={i} x={21 + i * 4.5} y={14.5} w={0.25} d={5} fill="#94A3B8" />)}
      <Tree x={27} y={5} />
      <Tree x={31} y={7} s={0.85} />

      {/* apartment blocks */}
      <Box x={3} y={3} w={10} d={12} h={21} c={CONCRETE} />
      <Windows x={3} y={3} w={10} d={12} h={21} rows={7} seed={2} />
      <OnLeft fy={15} x={6.6} z={0} w={2.6} h={2.6} fill="#3B4A5C" />
      <Box x={15} y={4} w={8} d={9} h={14} c={CONCRETE} />
      <Windows x={15} y={4} w={8} d={9} h={14} rows={5} seed={5} />

      <Car x={22} y={15} color={CAR_WHITE} />
      <Car x={26.5} y={15} color={CAR_DARK} />
      <Tree x={5} y={21} />
      <Tree x={10} y={24} s={0.9} />
      <Tree x={14} y={21} s={0.8} />
      <CameraPole x={20} y={27.4} h={7} face="right" />

      <MovingCar y={31.2} color={CAR_BLUE} from={-4} stop={16.4} to={40} />
      <Gate gx={21} />
      <Drone x={13} y={9} z={29} />
    </>
  );
}

function Office() {
  return (
    <>
      <Slab />
      <Flat x={3} y={18} w={30} d={9} fill="#DDE5EE" />
      {Array.from({ length: 8 }, (_, i) => <Flat key={i} x={3 + i * 3.8} y={18} w={0.15} d={9} fill="#C9D3DE" />)}
      <Road />
      <Flat x={2} y={3} w={6} d={12} fill={LAWN.top} />
      <Tree x={4} y={6} s={0.9} />
      <Tree x={5} y={12} />

      {/* low annex + glass tower */}
      <Box x={9} y={6} w={7} d={9} h={8} c={CONCRETE} />
      <Windows x={9} y={6} w={7} d={9} h={8} rows={3} seed={4} />
      <Box x={17} y={4} w={11} d={11} h={25} c={GLASS} />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i}>
          <OnLeft fy={15} x={17} z={2 + i * 2} w={11} h={0.18} fill="rgba(255,255,255,0.55)" />
          <OnRight fx={28} y={4} z={2 + i * 2} d={11} h={0.18} fill="rgba(255,255,255,0.4)" />
        </g>
      ))}
      {[[19, 9], [23, 15], [25, 5], [21, 19]].map(([wx, wz], i) => (
        <OnLeft key={i} fy={15} x={wx} z={wz + 0.4} w={1.6} h={1.3} fill="#FDE68A" className="ss-window" delay={i * 1.3} />
      ))}
      <OnLeft fy={15} x={20.5} z={0} w={4} h={2.4} fill="#2B3440" />

      {/* turnstiles in front of the entrance */}
      {[19.4, 21.6, 23.8, 26].map((tx) => (
        <Box key={tx} x={tx} y={17.6} w={0.7} d={1.8} h={1.3} c={DARK}>
          <OnLeft fy={19.4} x={tx + 0.15} z={1} w={0.4} h={0.2} fill="#34D399" className="ss-led" />
        </Box>
      ))}

      {/* people walking up to the turnstiles */}
      {[0, 2.6, 5.2].map((dly, i) => {
        const [mx, my] = shift(0, -12);
        return (
          <g key={i} className="ss-walk" style={{ ["--mx" as string]: `${mx}px`, ["--my" as string]: `${my}px`, animationDelay: `${dly}s` }}>
            <Person x={20.5 + i * 2.2} y={32} tone={["#3B6E9C", "#475569", "#C45A4A"][i]} />
          </g>
        );
      })}

      {/* visitor QR kiosk + camera */}
      <Box x={29} y={19} w={1.2} d={1.2} h={2.8} c={CONCRETE}>
        <OnLeft fy={20.2} x={29.2} z={1.6} w={0.8} h={0.9} fill="#0F172A" />
        <OnLeft fy={20.2} x={29.35} z={1.75} w={0.5} h={0.6} fill="#E2E8F0" />
      </Box>
      <CameraPole x={30.5} y={17.5} h={8} face="left" />
      <Tree x={32} y={24} s={0.85} />
      <Tree x={6} y={24} s={0.9} />
    </>
  );
}

function Retail() {
  return (
    <>
      <Slab />
      {/* parking lot */}
      <Flat x={3} y={16} w={30} d={11} fill="#6B7684" />
      {Array.from({ length: 7 }, (_, i) => <Flat key={i} x={5 + i * 4.2} y={16.5} w={0.22} d={4.5} fill="#E2E8F0" opacity={0.85} />)}
      {Array.from({ length: 7 }, (_, i) => <Flat key={`b${i}`} x={5 + i * 4.2} y={22} w={0.22} d={4.5} fill="#E2E8F0" opacity={0.85} />)}
      <Road />

      {/* mall with storefront + sign band */}
      <Box x={4} y={3} w={26} d={11} h={8} c={CONCRETE} />
      <OnLeft fy={14} x={5} z={0} w={24} h={3.4} fill="#9CC7DE" />
      {Array.from({ length: 8 }, (_, i) => <OnLeft key={i} fy={14} x={5 + i * 3} z={0} w={0.2} h={3.4} fill="#E2E8F0" />)}
      <OnLeft fy={14} x={9} z={5} w={16} h={1.8} fill="#0B192C" />
      <OnLeft fy={14} x={10} z={5.55} w={14} h={0.7} fill="#00B4D8" />
      <Box x={4} y={3} z={8} w={26} d={11} h={0.5} c={{ top: "#E9EEF3", left: "#CFD8E2", right: "#BAC6D2" }} />
      {/* rooftop units + corner cameras */}
      <Box x={8} y={5} z={8.5} w={3} d={2.5} h={1.6} c={{ top: "#CBD5E1", left: "#B6C2CF", right: "#A3B0BE" }} />
      <Box x={22} y={6} z={8.5} w={2.4} d={2.4} h={1.2} c={{ top: "#CBD5E1", left: "#B6C2CF", right: "#A3B0BE" }} />
      {[P(30, 14, 7.6), P(4, 14, 7.6)].map(([cx, cy], i) => (
        <g key={i}>
          <rect x={cx - 4} y={cy - 2.5} width={8} height={5} rx={1.5} fill="#2B3440" />
          <circle cx={cx + (i ? -2.6 : 2.6)} cy={cy} r={1.1} fill="#00C2FF" className="ss-led" style={{ animationDelay: `${i * 0.8}s` }} />
        </g>
      ))}

      {/* parked cars */}
      <Car x={6} y={17.2} color={CAR_WHITE} />
      <Car x={14.4} y={17.2} color={CAR_RED} />
      <Car x={22.8} y={17.2} color={CAR_DARK} />
      <Car x={10.2} y={22.8} color={CAR_BLUE} />
      <Car x={27} y={22.8} color={CAR_WHITE} />

      {/* pay kiosk by the gate */}
      <Box x={14.2} y={26.4} w={1.1} d={1.1} h={2.6} c={CONCRETE}>
        <OnLeft fy={27.5} x={14.35} z={1.5} w={0.8} h={0.8} fill="#0F172A" />
        <OnLeft fy={27.5} x={14.5} z={1.65} w={0.5} h={0.5} fill="#34D399" className="ss-led" />
      </Box>

      <MovingCar y={31.2} color={CAR_DARK} from={-4} stop={11.2} to={40} delay={1} />
      <Gate gx={16} delay={1} />
      <Drone x={20} y={7} z={24} delay={2} />
      <Tree x={33} y={4} s={0.9} />
      <Tree x={33} y={9} />
    </>
  );
}

const STYLE = `
.ss * { transform-box: view-box; }
.ss-led { animation: ssLed 2.6s ease-in-out infinite; }
.ss-window { animation: ssWin 7s ease-in-out infinite; }
.ss-drone { animation: ssBob 3.2s ease-in-out infinite alternate; }
.ss-drift { animation: ssDrift 9s ease-in-out infinite alternate; }
.ss-car { animation: ssCar 9s cubic-bezier(.45,0,.3,1) infinite; }
.ss-arm { animation: ssArm 9s ease-in-out infinite; }
.ss-walk { animation: ssWalk 8s linear infinite; }
.ss-step { animation: ssStep .55s ease-in-out infinite alternate; }
.ss-step-b { animation-delay: -.55s; }
@keyframes ssLed { 0%,100% { opacity: .35 } 50% { opacity: 1 } }
@keyframes ssWin { 0%,40%,100% { opacity: 1 } 50%,90% { opacity: .25 } }
@keyframes ssBob { from { transform: translateY(0) } to { transform: translateY(-5px) } }
@keyframes ssDrift { from { transform: translate(-18px, -6px) } to { transform: translate(22px, 10px) } }
@keyframes ssCar {
  0% { transform: translate(0, 0); opacity: 0 }
  7% { opacity: 1 }
  28%, 46% { transform: translate(var(--sx), var(--sy)) }
  88% { transform: translate(var(--ex), var(--ey)); opacity: 1 }
  94%, 100% { transform: translate(var(--ex), var(--ey)); opacity: 0 }
}
/* the arm points down-left (150° on screen); +120° turns it straight up, i.e. the boom lifts vertically */
@keyframes ssArm { 0%, 33% { transform: rotate(0) } 41%, 72% { transform: rotate(120deg) } 82%, 100% { transform: rotate(0) } }
@keyframes ssStep { from { transform: translateY(0) } to { transform: translateY(-1.4px) } }
@keyframes ssWalk { 0% { transform: translate(0, 0); opacity: 0 } 10% { opacity: 1 } 80% { opacity: 1 } 92%, 100% { transform: translate(var(--mx), var(--my)); opacity: 0 } }
@media (prefers-reduced-motion: reduce) { .ss * { animation: none !important; } }
`;

/** Isometric 3D diorama for one sector. `fit="meet"` keeps the whole model visible in tall panels. */
export function SectorScene({ variant, className = "h-60", fit = "slice" }: { variant: SceneVariant; className?: string; fit?: "slice" | "meet" }) {
  return (
    <div className={`relative overflow-hidden bg-[linear-gradient(180deg,#EAF2F9_0%,#F6F9FC_70%)] dark:bg-[linear-gradient(180deg,#132235_0%,#0C1724_75%)] ${className}`}>
      {/* viewBox framed tightly around the slab (x 133–507) and the tallest roof/drone, so the model fills the panel */}
      <svg viewBox="106 6 428 392" preserveAspectRatio={`xMidYMid ${fit}`} className="ss absolute inset-0 h-full w-full" aria-hidden>
        <style>{STYLE}</style>
        <ellipse cx={320} cy={384} rx={196} ry={12} fill="rgba(15,23,42,0.10)" />
        {variant === "residential" && <Residential />}
        {variant === "office" && <Office />}
        {variant === "retail" && <Retail />}
      </svg>
    </div>
  );
}
