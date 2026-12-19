import { useState, useEffect, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, ChevronDown, Check, AlertCircle, ArrowUp, ArrowDown } from "lucide-react";
import { CrayonIcon, type CrayonIconName } from "./CrayonIcon";
import type { GlobalState } from "../lib/emotionalState";
import { type Role, roleMeta, INSIGHTS_COPY, INSIGHTS_TREND_COPY } from "../lib/roles";
import { daysPostpartum } from "./screens";
import flowerMood from "../../imports/image-35.png";
import flowerBody from "../../imports/image-36.png";
import flowerSupport from "../../imports/image-37.png";
import flowerEnergy from "../../imports/image-38.png";

// ─── shared colours ─────────────────────────────────────────────────────────
const SAGE = "#778538";
const SAGE_LIGHT = "#6f7a3c";
const SAGE_BG = "#f4f6ee";
const BLUSH = "#ffa8ca";
const CREAM = "#fffaf2";
const CARD_SHADOW = "0 2px 12px rgba(119,133,56,0.12)";

// ─── Flower petal chart — dual Mind/Body petals ──────────────────────────────
// 8 axes matching the wireframe exactly
const CHART_AXES: { label: string; icon: CrayonIconName; angle: number; color: "mind" | "body" }[] = [
  { label: "Anxious",           icon: "anxious",     angle: 270, color: "mind" },   // top
  { label: "Energy",            icon: "energy",      angle: 315, color: "body" },   // top-right
  { label: "Appetite",          icon: "appetite",    angle: 0,   color: "body" },   // right
  { label: "Physical Recovery", icon: "recovery",    angle: 45,  color: "body" },   // bottom-right
  { label: "Sleep",             icon: "sleep",       angle: 90,  color: "body" },   // bottom
  { label: "Overwhelmed",       icon: "overwhelmed", angle: 135, color: "mind" },   // bottom-left
  { label: "Invisible",         icon: "invisible",   angle: 180, color: "mind" },   // left
  { label: "Lonely",            icon: "lonely",      angle: 225, color: "mind" },   // top-left
];

function FlowerPetalChart({
  mindScores,
  bodyScores,
}: {
  mindScores: number[];
  bodyScores: number[];
}) {
  const maxR = 320;
  const emojiR = maxR + 72;  // labels sit tighter against petal tips
  const labelPad = 64;        // space for icon + text beyond emojiR
  const W = (emojiR + labelPad) * 2;
  const H = W;
  const cx = W / 2;
  const cy = H / 2;

  const toRad = (deg: number) => (deg * Math.PI) / 180;

  // Exact petal shape lifted from the Figma flower (Frame 165). It is authored
  // pointing straight up, base at (PB_X, PB_Y), tip at (PB_X, PB_Y − PETAL_LEN).
  // We place a copy per axis by transforming this canonical path, so the petal
  // geometry is pixel-identical to the design (just scaled to each score).
  const PETAL_D =
    "M161.927 44.1236C162.004 44.1236 162.153 44.1646 162.382 44.3443C162.606 44.5192 162.867 44.7943 163.159 45.1802C163.743 45.9514 164.411 47.1089 165.128 48.6246C166.56 51.6519 168.159 56.0499 169.654 61.4996C172.643 72.3965 175.208 87.4587 175.208 104.096C175.208 120.719 171.791 135.775 168.373 146.678C166.664 152.129 164.955 156.54 163.674 159.586C163.034 161.108 162.501 162.29 162.129 163.09C162.056 163.246 161.987 163.385 161.927 163.511C161.868 163.385 161.799 163.245 161.727 163.09C161.355 162.29 160.821 161.108 160.18 159.586C158.9 156.54 157.191 152.129 155.482 146.678C152.064 135.775 148.648 120.719 148.648 104.096C148.648 87.4586 151.212 72.3965 154.202 61.4996C155.697 56.0499 157.295 51.6519 158.727 48.6246C159.444 47.1089 160.112 45.9515 160.696 45.1802C160.988 44.7943 161.249 44.5192 161.472 44.3443C161.702 44.1647 161.851 44.1236 161.927 44.1236Z";
  const PB_X = 161.927;
  const PB_Y = 163.511;
  const PETAL_LEN = 119.3874;

  // Transform that maps the canonical up-pointing petal onto `angleDeg` at the
  // given reach `r`: move base to centre, scale to reach, rotate onto the axis.
  // The canonical petal points up, so its local X is the width — `PETAL_WIDTH`
  // fattens the petal cross-axis without changing its length.
  const PETAL_WIDTH = 1.6;
  const petalTransform = (angleDeg: number, r: number) => {
    const s = r / PETAL_LEN;
    return `translate(${cx} ${cy}) rotate(${angleDeg + 90}) scale(${s * PETAL_WIDTH} ${s}) translate(${-PB_X} ${-PB_Y})`;
  };

  // Grid ring polygon through all 8 axes at fraction f
  const ringPoints = (f: number) =>
    CHART_AXES.map(({ angle }) => {
      const r = maxR * f;
      const rad = toRad(angle);
      return `${cx + r * Math.cos(rad)},${cy + r * Math.sin(rad)}`;
    }).join(" ");

  // Cream octagon pollen at the centre (Figma Polygon 2)
  const POLLEN_F = 0.163;

  // Mind axes are 0,5,6,7 (indices); body are 1,2,3,4
  const mindIdxs = [0, 5, 6, 7];
  const bodyIdxs = [1, 2, 3, 4];

  // Petals scale out from the central pollen on entrance.
  // Setting transform-box to the view-box lets transform-origin resolve to the
  // exact centre point, so each petal "grows" from the pollen to its tip.
  const petalGrow = (i: number) => ({
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { duration: 1.25, ease: [0.42, 0, 0.2, 1] as const, delay: 0.2 + i * 0.11 },
    style: {
      transformBox: "view-box" as const,
      transformOrigin: `${cx}px ${cy}px`,
    },
  });

  // Combined draw order: petals + their tip dots, keyed by axis
  const petals = [
    ...mindIdxs.map((axisIdx, i) => ({ axisIdx, i, kind: "mind" as const, score: Math.max(0.08, mindScores[i] ?? 0.5) })),
    ...bodyIdxs.map((axisIdx, i) => ({ axisIdx, i, kind: "body" as const, score: Math.max(0.08, bodyScores[i] ?? 0.5) })),
  ];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      {/* dark-green octagon spider web, no spokes */}
      {[1 / 3, 1 / 2, 2 / 3, 5 / 6, 1].map((f) => (
        <polygon
          key={f}
          points={ringPoints(f)}
          fill="none"
          stroke="#3f5932"
          strokeOpacity={0.5}
          strokeWidth="1.6"
        />
      ))}

      {/* petals — exact Figma shape, each unfurls from the pollen to its tip */}
      {petals.map(({ axisIdx, kind, score }, idx) => {
        const { angle } = CHART_AXES[axisIdx];
        const isMind = kind === "mind";
        return (
          <motion.g key={`${kind}-${axisIdx}`} {...petalGrow(idx)}>
            <g transform={petalTransform(angle, maxR * score)}>
              <path
                d={PETAL_D}
                fill={isMind ? "#ef7ba8" : "#5B9821"}
                fillOpacity={0.3}
                stroke="#D9D9D9"
                strokeWidth={1.6}
                vectorEffect="non-scaling-stroke"
              />
            </g>
          </motion.g>
        );
      })}

      {/* tip dots — appear once each petal has reached out */}
      {petals.map(({ axisIdx, kind, score }, idx) => {
        const { angle } = CHART_AXES[axisIdx];
        const r = maxR * score;
        const rad = toRad(angle);
        const dx = cx + r * Math.cos(rad);
        const dy = cy + r * Math.sin(rad);
        const isMind = kind === "mind";
        return (
          <motion.circle
            key={`dot-${kind}-${axisIdx}`}
            cx={dx}
            cy={dy}
            r={5.6}
            fill={isMind ? "#ef7ba8" : "#5B9821"}
            stroke="#CCCCCC"
            strokeWidth="1.6"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.2 + idx * 0.11 + 0.85 }}
            style={{ transformBox: "view-box", transformOrigin: `${dx}px ${dy}px` }}
          />
        );
      })}

      {/* centre pollen — cream octagon (Figma Polygon 2) */}
      <motion.polygon
        points={ringPoints(POLLEN_F)}
        fill="#FFE8C6"
        stroke="#D9D9D9"
        strokeWidth="1.6"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "backOut" }}
        style={{ transformBox: "view-box", transformOrigin: `${cx}px ${cy}px` }}
      />

      {/* crayon icon + label at each axis tip — label is always centred below the icon in screen space */}
      {CHART_AXES.map(({ label, icon, angle }, i) => {
        const rad = toRad(angle);
        const ex = cx + emojiR * Math.cos(rad);
        const ey = cy + emojiR * Math.sin(rad);
        const isDouble = label === "Physical Recovery";
        const iconSize = 48;
        return (
          <g key={i}>
            {/* crayon icon centred on its point */}
            <foreignObject
              x={ex - iconSize / 2}
              y={ey - iconSize / 2}
              width={iconSize}
              height={iconSize}
            >
              <div className="flex items-center justify-center w-full h-full">
                <CrayonIcon name={icon} size={iconSize} />
              </div>
            </foreignObject>
            {/* label directly below the icon, horizontally centred */}
            <text
              x={ex}
              y={ey + 40}
              textAnchor="middle"
              dominantBaseline="hanging"
              fontSize="26"
              fill="#333"
              fontFamily="Inter, sans-serif"
            >
              {isDouble ? (
                <>
                  <tspan x={ex} dy="0">Physical</tspan>
                  <tspan x={ex} dy="30">Recovery</tspan>
                </>
              ) : label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─── Simple sparkline SVG ────────────────────────────────────────────────────
function Sparkline({ points, color, id }: { points: number[]; color: string; id: string }) {
  const w = 100;
  const h = 28;
  const padX = 0;
  const padYTop = 4;
  const padYBot = 2;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;

  const xs = points.map((_, i) => padX + (i / (points.length - 1)) * (w - padX * 2));
  const ys = points.map((v) => padYTop + (1 - (v - min) / range) * (h - padYTop - padYBot));

  // Build a smooth cubic bezier path through all points
  const smooth = (pts: [number, number][]) => {
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1];
      const [x1, y1] = pts[i];
      const cp1x = x0 + (x1 - x0) * 0.45;
      const cp2x = x1 - (x1 - x0) * 0.45;
      d += ` C ${cp1x} ${y0}, ${cp2x} ${y1}, ${x1} ${y1}`;
    }
    return d;
  };

  const pts: [number, number][] = xs.map((x, i) => [x, ys[i]]);
  const linePath = smooth(pts);
  // Close the area by going to bottom-right then bottom-left
  const areaPath = `${linePath} L ${xs[xs.length - 1]} ${h} L ${xs[0]} ${h} Z`;
  const gradId = `spark-grad-${id}`;

  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {/* filled area */}
      <path d={areaPath} fill={`url(#${gradId})`} />
      {/* smooth line */}
      <path d={linePath} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Week picker pill with dropdown calendar ─────────────────────────────────
function WeekPickerPill({ onWeekChange }: { onWeekChange?: (start: Date, end: Date) => void }) {
  const today = new Date();
  const getWeekStart = (d: Date) => {
    const s = new Date(d);
    s.setDate(d.getDate() - d.getDay() + 1); // Monday
    s.setHours(0, 0, 0, 0);
    return s;
  };
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedStart, setSelectedStart] = useState(() => getWeekStart(today));

  const selectedEnd = new Date(selectedStart);
  selectedEnd.setDate(selectedStart.getDate() + 6);

  const fmt = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const label = `${fmt(selectedStart)} – ${fmt(selectedEnd)}`;

  const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  // Build weeks for the current view month
  const firstDay = new Date(viewYear, viewMonth, 1);
  const startOffset = (firstDay.getDay() + 6) % 7; // Mon=0
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const weeks: (Date | null)[][] = [];
  let day = 1 - startOffset;
  while (day <= daysInMonth) {
    const week: (Date | null)[] = [];
    for (let i = 0; i < 7; i++, day++) {
      week.push(day >= 1 && day <= daysInMonth ? new Date(viewYear, viewMonth, day) : null);
    }
    weeks.push(week);
  }

  const selectWeek = (d: Date) => {
    const ws = getWeekStart(d);
    const we = new Date(ws);
    we.setDate(ws.getDate() + 6);
    setSelectedStart(ws);
    onWeekChange?.(ws, we);
    setOpen(false);
  };

  const isInSelectedWeek = (d: Date | null) => {
    if (!d) return false;
    return d >= selectedStart && d <= selectedEnd;
  };

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full transition-all"
        style={{ border: `1.5px solid ${open ? SAGE : "#111"}`, background: open ? "rgba(119,133,56,0.08)" : "transparent" }}
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <path d="M2 5.333h12M5.333 2v1.333M10.667 2v1.333M3.333 3.333h9.334C13.403 3.333 14 3.93 14 4.667v8c0 .736-.597 1.333-1.333 1.333H3.333A1.333 1.333 0 012 12.667v-8c0-.736.597-1.334 1.333-1.334z" stroke={open ? SAGE : "#111"} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className="text-[13px]" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: open ? SAGE : "#111" }}>
          {label}
        </span>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
          <path d="M3.5 5L6 7.5L8.5 5" stroke={open ? SAGE : "#111"} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {open && (
        <div
          className="absolute left-0 top-full mt-2 z-50 rounded-[16px] p-3"
          style={{ background: CREAM, boxShadow: "0 8px 24px rgba(119,133,56,0.18)", border: `1px solid rgba(119,133,56,0.15)`, minWidth: 220 }}
        >
          {/* Month nav */}
          <div className="flex items-center justify-between mb-2 px-1">
            <button onClick={prevMonth} className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-sage-100" style={{ color: SAGE }}>‹</button>
            <p className="text-[13px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#2a3a0a" }}>
              {monthNames[viewMonth]} {viewYear}
            </p>
            <button onClick={nextMonth} className="w-6 h-6 flex items-center justify-center rounded-full" style={{ color: SAGE }}>›</button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 mb-1">
            {["M","T","W","T","F","S","S"].map((d, i) => (
              <p key={i} className="text-center text-[13px]" style={{ color: SAGE_LIGHT, fontFamily: "'Quicksand:Medium',sans-serif" }}>{d}</p>
            ))}
          </div>

          {/* Weeks */}
          {weeks.map((week, wi) => {
            const firstValid = week.find(d => d !== null);
            const anySelected = week.some(isInSelectedWeek);
            return (
              <button
                key={wi}
                onClick={() => firstValid && selectWeek(firstValid)}
                className="grid grid-cols-7 w-full rounded-[8px] mb-0.5 transition-all"
                style={{ background: anySelected ? "rgba(119,133,56,0.15)" : "transparent" }}
              >
                {week.map((d, di) => (
                  <p
                    key={di}
                    className="text-center text-[13px] py-1"
                    style={{
                      fontFamily: "'Quicksand:Regular',sans-serif",
                      color: !d ? "transparent" : isInSelectedWeek(d) ? SAGE : "#333",
                      fontWeight: isInSelectedWeek(d) ? 700 : 400,
                    }}
                  >
                    {d ? d.getDate() : "·"}
                  </p>
                ))}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Dashboard indicators ────────────────────────────────────────────────────

// Mood sparkline — seven points, dark-green line with a soft pink final leg
function MoodSparkline({ points, big = false }: { points: number[]; big?: boolean }) {
  const w = 130;
  const h = big ? 96 : 52;
  const padX = 6;
  const padY = 8;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const xs = points.map((_, i) => padX + (i / (points.length - 1)) * (w - padX * 2));
  const ys = points.map((v) => padY + (1 - (v - min) / range) * (h - padY * 2));
  const pts = xs.map((x, i) => [x, ys[i]] as const);
  const head = pts.slice(0, -1).map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`).join(" ");
  const [ax, ay] = pts[pts.length - 2];
  const [bx, by] = pts[pts.length - 1];

  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden>
      <path d={head} fill="none" stroke="#2f4a1c" strokeWidth={big ? 2 : 1.8} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M ${ax} ${ay} L ${bx} ${by}`} fill="none" stroke="#ff6fa5" strokeWidth={big ? 2.4 : 2} strokeLinecap="round" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={big ? 3.4 : 2.6} fill={i === pts.length - 1 ? "#ff6fa5" : "#2f4a1c"} />
      ))}
    </svg>
  );
}

// Energy — four segments progressing pale → dark green
function SegmentBar({ filled }: { filled: number }) {
  const colors = ["#cfe6b8", "#9ccb6d", "#5f9e3a", "#356b1f"];
  return (
    <div className="flex gap-2" aria-hidden>
      {colors.map((c, i) => (
        <div
          key={i}
          className="h-3 flex-1 rounded-full"
          style={{ background: i < filled ? c : "rgba(119,133,56,0.15)" }}
        />
      ))}
    </div>
  );
}

// Body comfort — subtle upper semicircle showing the count of reported areas
function SemiArc({ value, total, big = false }: { value: number; total: number; big?: boolean }) {
  const scale = big ? 1.6 : 1;
  const r = 56 * scale;
  const sw = 8 * scale;
  const cx = r + sw;
  const cy = r + sw;
  const w = (r + sw) * 2;
  const h = r + sw * 2;
  const semi = Math.PI * r;
  const frac = total > 0 ? Math.max(0, Math.min(1, value / total)) : 0;
  const path = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMax meet" aria-hidden>
      <path d={path} fill="none" stroke="rgba(119,133,56,0.22)" strokeWidth={sw} strokeLinecap="round" />
      <path d={path} fill="none" stroke="#f0a93a" strokeWidth={sw} strokeLinecap="round" strokeDasharray={`${frac * semi} ${semi}`} />
    </svg>
  );
}

// Small lotus bud for the Support row
function MiniLotus({ filled, size = 22 }: { filled: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden style={{ opacity: filled ? 1 : 0.45 }}>
      <g fill={filled ? "#ff6fa5" : "#ffc1d6"}>
        <path d="M12 4C14.3 9 14.3 15 12 21C9.7 15 9.7 9 12 4Z" />
        <path d="M12 21C8 17.4 5.6 12.8 5 7.8C9.6 9.3 11.5 14 12 21Z" />
        <path d="M12 21C16 17.4 18.4 12.8 19 7.8C14.4 9.3 12.5 14 12 21Z" />
      </g>
    </svg>
  );
}

function LotusRow({ filled, total, size }: { filled: number; total: number; size?: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-hidden>
      {Array.from({ length: total }).map((_, i) => (
        <MiniLotus key={i} filled={i < filled} size={size} />
      ))}
    </div>
  );
}

// ─── Insight card ────────────────────────────────────────────────────────────
type InsightCardData = {
  id: string;
  label: string;
  flower: string;
  value: string;
  sub: string;
  indicator: ReactNode;
  detailIndicator: ReactNode;
  note: string;
  locked?: boolean;
};

function InsightCard({ card, enough, onOpen }: { card: InsightCardData; enough: boolean; onOpen: () => void }) {
  const showInsight = enough && !card.locked;
  const ariaLabel = card.locked
    ? `${card.label}: shared only with permission.`
    : showInsight
      ? `${card.label}: ${card.value}, ${card.sub}. Tap for details.`
      : `${card.label}: keep checking in to reveal patterns.`;
  return (
    <button
      onClick={onOpen}
      aria-label={ariaLabel}
      className="relative flex h-[172px] flex-col overflow-hidden rounded-[20px] p-4 text-left active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3f5932] focus-visible:ring-offset-2"
      style={{ background: CREAM, boxShadow: CARD_SHADOW }}
    >
      {/* decorative crayon flower — large, bleeds off both the top and right edges */}
      <img
        src={card.flower}
        alt=""
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-[220px] w-[220px] object-contain"
        style={{ zIndex: 0, transform: "translate(38%, -34%)" }}
      />
      <div className="relative pr-8" style={{ zIndex: 1 }}>
        <p className="text-[11px] uppercase tracking-[0.5px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: SAGE, opacity: 0.75 }}>
          {card.label}
        </p>
        {card.locked ? (
          <p className="mt-2 text-[13px] leading-[19px] text-[#6b7549]" style={{ fontFamily: "'Quicksand:Medium',sans-serif" }}>
            Shared only with permission
          </p>
        ) : showInsight ? (
          <>
            <p className="mt-1 text-[#1f2b12]" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", fontSize: 22, lineHeight: "26px" }}>
              {card.value}
            </p>
            <p className="mt-0.5 text-[12px] leading-[16px] text-[#5c6747]" style={{ fontFamily: "'Quicksand:Regular',sans-serif" }}>
              {card.sub}
            </p>
          </>
        ) : (
          <p className="mt-2 text-[12px] leading-[17px] text-[#5c6747]" style={{ fontFamily: "'Quicksand:Regular',sans-serif" }}>
            Keep checking in to reveal patterns.
          </p>
        )}
      </div>
      {/* indicator pinned to the bottom — absolutely positioned so it never conflicts with text */}
      {showInsight && (
        <div className="absolute bottom-4 left-4 right-4" style={{ zIndex: 1 }}>
          {card.indicator}
        </div>
      )}
    </button>
  );
}

// ─── Insight detail modal ────────────────────────────────────────────────────
function recentCheckInDays(n: number) {
  const out: string[] = [];
  const t = new Date();
  for (let i = 0; i < n; i++) {
    const d = new Date(t);
    d.setDate(t.getDate() - i);
    out.push(d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" }));
  }
  return out.reverse();
}

function InsightDetailModal({ card, checkInCount, onClose }: { card: InsightCardData; checkInCount: number; onClose: () => void }) {
  const days = recentCheckInDays(checkInCount);
  return (
    <motion.div
      className="absolute inset-0 z-40 flex items-end justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ background: "rgba(42,58,10,0.28)", backdropFilter: "blur(2px)" }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${card.label} details`}
        className="relative w-full max-h-[86%] overflow-y-auto rounded-t-[24px] px-5 pt-4 pb-8"
        style={{ background: CREAM }}
        initial={{ y: 40 }}
        animate={{ y: 0 }}
        exit={{ y: 40 }}
        transition={{ duration: 0.28, ease: "easeInOut" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full" style={{ background: "rgba(119,133,56,0.3)" }} />
        <div className="flex items-center justify-between">
          <p className="text-[14px]" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: SAGE }}>{card.label}</p>
          <button onClick={onClose} className="rounded-full px-3 py-1 text-[13px]" style={{ background: "rgba(119,133,56,0.12)", color: SAGE, fontFamily: "'Quicksand:SemiBold',sans-serif" }}>
            Close
          </button>
        </div>
        <p className="mt-1 text-[#1f2b12]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", fontSize: 32, lineHeight: "36px" }}>
          {card.value}
        </p>
        <p className="text-[15px] text-[#5c6747]" style={{ fontFamily: "'Quicksand:Regular',sans-serif" }}>{card.sub}</p>

        <div className="mt-5 rounded-[18px] p-4" style={{ background: SAGE_BG }}>
          {card.detailIndicator}
        </div>

        <p className="mt-4 text-[14px] leading-[1.6] text-[#3f5932]" style={{ fontFamily: "'Quicksand:Regular',sans-serif" }}>
          {card.note}
        </p>

        <p className="mt-5 text-[13px] uppercase tracking-[0.6px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: SAGE_LIGHT }}>
          Based on {checkInCount} check-in{checkInCount === 1 ? "" : "s"}
        </p>
        <div className="mt-2 space-y-1.5">
          {days.map((d) => (
            <div key={d} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: SAGE }} />
              <span className="text-[14px] text-[#3f3f3f]" style={{ fontFamily: "'Quicksand:Regular',sans-serif" }}>{d}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Trends tab — weekly snapshot dashboard ──────────────────────────────────
function TrendsTab({
  hasCheckIn,
  gs,
  role = "mother",
  onGoToStage,
}: {
  emotions?: string[];
  hasCheckIn: boolean;
  gs: GlobalState;
  role?: Role;
  onGoToStage?: () => void;
}) {
  const isMother = role === "mother";
  const trend = gs.insightState.trend;

  // real-data gating — comparisons need ≥3 check-ins in this AND the prior period
  const checkInCount = hasCheckIn ? Math.max(3, Math.min(gs.insightState.consistencyDays || 5, 7)) : 0;
  const prevCount = hasCheckIn ? 5 : 0;
  const enough = checkInCount >= 3;
  const canCompare = enough && prevCount >= 3;

  const energy = gs.emotionalState.energy;
  const segments = Math.max(1, Math.min(4, Math.round(energy * 4)));
  const tenderAreas = Math.max(0, Math.min(6, Math.round(gs.emotionalState.stress * 4)));
  const supported = Math.max(0, Math.min(checkInCount, Math.round((1 - gs.emotionalState.socialNeed) * checkInCount)));

  const moodValue = trend === "rising" ? "Lighter" : trend === "dipping" ? "Tender" : "Steady";
  const moodSub = canCompare ? (trend === "steady" ? "as last week" : "than last week") : "so far this week";
  const moodLine =
    trend === "rising"
      ? [2, 2.6, 2.3, 3, 2.8, 3.4, 4]
      : trend === "dipping"
        ? [4, 3.6, 3.8, 3.2, 3, 2.6, 2.3]
        : [3, 3.2, 2.9, 3.1, 3, 3.2, 3.1];

  const energyValue = energy >= 0.6 ? "Steady" : energy >= 0.4 ? "Variable" : "Gentle";

  const [openCard, setOpenCard] = useState<string | null>(null);

  const cards: InsightCardData[] = [
    {
      id: "mood",
      label: "Mood",
      flower: flowerMood,
      value: moodValue,
      sub: moodSub,
      indicator: <MoodSparkline points={moodLine} />,
      detailIndicator: <MoodSparkline points={moodLine} big />,
      note:
        "A plain-language reflection of how your check-ins have felt, not a clinical score. Direction is shown in words, not colour alone.",
    },
    {
      id: "energy",
      label: "Energy",
      flower: flowerEnergy,
      value: energyValue,
      sub: "most days",
      indicator: <SegmentBar filled={segments} />,
      detailIndicator: (
        <div className="space-y-2">
          <SegmentBar filled={segments} />
          <p className="text-[13px] text-[#5c6747]" style={{ fontFamily: "'Quicksand:Regular',sans-serif" }}>
            Filled from pale to deep green as more days felt energised.
          </p>
        </div>
      ),
      note: "How energised your days have felt across your recent check-ins.",
    },
    {
      id: "body",
      label: "Body comfort",
      flower: flowerBody,
      value: `${tenderAreas} area${tenderAreas === 1 ? "" : "s"}`,
      sub: "reported as tender",
      indicator: (
        <div className="mx-auto w-[120px]">
          <SemiArc value={tenderAreas} total={6} />
        </div>
      ),
      detailIndicator: (
        <div className="mx-auto w-[180px]">
          <SemiArc value={tenderAreas} total={6} big />
        </div>
      ),
      note:
        "This simply reflects how many areas you noted as tender in your check-ins. It is not a diagnosis or an interpretation of symptoms.",
      locked: !isMother, // private symptoms — not shared without permission
    },
    {
      id: "support",
      label: "Support",
      flower: flowerSupport,
      value: `${supported} of ${checkInCount || 5}`,
      sub: "check-ins felt supported",
      indicator: <LotusRow filled={supported} total={checkInCount || 5} />,
      detailIndicator: <LotusRow filled={supported} total={checkInCount || 5} size={30} />,
      note: "How many of your check-ins this week felt supported by the people around you.",
    },
  ];

  const activeCard = cards.find((c) => c.id === openCard) || null;

  return (
    <div className="px-5 pt-1 pb-[130px]">
      {/* heading */}
      <h2 className="text-[20px] text-[#2a3a0a]" style={{ fontFamily: "'Quicksand:Bold',sans-serif" }}>
        Your weekly snapshot
      </h2>
      <p className="mt-0.5 text-[14px] text-[#5b5b5b]" style={{ fontFamily: "'Quicksand:Regular',sans-serif" }}>
        Patterns across your recent check-ins.
      </p>

      {/* date-range selector */}
      <div className="mt-3">
        <WeekPickerPill />
      </div>
      <p className="mt-2 text-[14px] text-[#6b7549]" style={{ fontFamily: "'Quicksand:Regular',sans-serif" }}>
        {enough ? `Based on ${checkInCount} check-ins.` : "Keep checking in to reveal patterns."}
      </p>

      {!isMother && (
        <p className="mt-2 text-[13px] leading-[1.5] text-[#6b7549]" style={{ fontFamily: "'Quicksand:Regular',sans-serif" }}>
          You&rsquo;re viewing only what {gs.user.name.split(" ")[0]} has chosen to share. Private details stay private.
        </p>
      )}

      {/* 2×2 insight grid */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        {cards.map((card) => (
          <InsightCard key={card.id} card={card} enough={enough} onOpen={() => setOpenCard(card.id)} />
        ))}
      </div>

      {/* suggested focus banner → stage guide */}
      {onGoToStage && (
        <div
          className="mt-4 rounded-[18px] px-4 py-3.5"
          style={{ background: "linear-gradient(120deg, #f6f8ee 0%, #fbf0f3 100%)", border: "1px solid rgba(119,133,56,0.18)" }}
        >
          <p className="text-[12px] uppercase tracking-[0.6px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: SAGE_LIGHT }}>
            Suggested focus for next week
          </p>
          <p className="mt-1 text-[15px] leading-[20px] text-[#2a3a0a]" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif" }}>
            Rest, nourishment, and gentle movement
          </p>
          <p className="mt-0.5 text-[13px] text-[#6b7549]" style={{ fontFamily: "'Quicksand:Regular',sans-serif" }}>
            This pattern is tracked for your next appointment
          </p>
          <button
            onClick={onGoToStage}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3f5932] focus-visible:ring-offset-2"
            style={{ background: "#ffe3ec", color: "#b25b7f" }}
          >
            <span className="text-[15px]" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif" }}>
              See our guide
            </span>
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      <AnimatePresence>
        {activeCard && !activeCard.locked && enough && (
          <InsightDetailModal card={activeCard} checkInCount={checkInCount} onClose={() => setOpenCard(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Stage Guide sub-screen ──────────────────────────────────────────────────
const STAGES = [
  { label: "Day 0–1" },
  { label: "Day 2–7" },
  { label: "Wks 2–6" },
  { label: "> 6 Wks" },
];

const STAGE_INFO: Record<number, { expect: string; alert: string }> = {
  0: {
    expect: "The first 24 hours after birth. Your body is in recovery mode — rest, skin-to-skin, and colostrum are your priorities. Bleeding is heavy and normal.",
    alert: "Postpartum blues begin in the first days for up to 80% of mothers. Tears and mood swings are expected.",
  },
  1: {
    expect: "Lochia continues, afterpains may intensify with nursing. Sleep deprivation sets in. Your milk is coming in — engorgement is common. Be gentle with yourself.",
    alert: "Watch for signs of infection: fever above 38°C, foul-smelling discharge, or red streaking.",
  },
  2: {
    expect: "Week 2: Lochia stops. Stitches dissolve. You may feel more yourself physically even if emotionally raw.\n\nWeek 4: Uterus near pre-pregnancy size. Energy returns in glimpses.\n\nWeek 6: Your 6-week check is the key milestone – clearance for exercise and full activity depends on your individual healing.",
    alert: "Week 2-6 are when postpartum depression most commonly surfaces.",
  },
  3: {
    expect: "Physical recovery is largely complete for most mothers. You may be returning to work, resuming exercise, and adjusting to a new normal. Hormones are still settling.",
    alert: "Postpartum anxiety can emerge or persist beyond 6 weeks. You deserve support at every stage — there's no expiry on needing care.",
  },
};

// Donut progress indicator matching the wireframe "3 of 7" circle
function DonutProgress({ done, total }: { done: number; total: number }) {
  const r = 22;
  const circ = 2 * Math.PI * r;
  const filled = (done / total) * circ;
  return (
    <div className="relative shrink-0 w-14 h-14 flex items-center justify-center">
      <svg width="56" height="56" viewBox="0 0 56 56" className="absolute inset-0 -rotate-90">
        <circle cx="28" cy="28" r={r} fill="none" stroke="rgba(119,133,56,0.15)" strokeWidth="5" />
        <circle
          cx="28" cy="28" r={r}
          fill="none"
          stroke={SAGE}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${circ}`}
        />
      </svg>
      <p className="relative text-[13px] font-semibold" style={{ color: SAGE, fontFamily: "'Quicksand:SemiBold',sans-serif" }}>
        {done}/{total}
      </p>
    </div>
  );
}

// ─── Progressive Stage Accordion ────────────────────────────────────────────
// Fixed Week 2 / Week 4 / Week 6 milestones — always shown in this order
// regardless of which stage pill is active above. Week 2 is the anchor and
// opens by default. Only one stage is expanded at a time (accordion logic).

const WEEKLY_STAGES: {
  id: string;
  week: string;
  preview: string;
  bullets: { label: string; body: string }[];
}[] = [
  {
    id: "w2",
    week: "Week 2",
    preview: "Early recovery begins. Physical changes stabilise.",
    bullets: [
      { label: "Lochia slows", body: "Bleeding lightens and often stops around day 10–14." },
      { label: "Stitches dissolve", body: "If you had a tear or episiotomy, stitches typically dissolve by now. Soreness should ease." },
      { label: "Emotionally raw", body: "You may feel more yourself physically while still processing emotionally. Both are valid." },
    ],
  },
  {
    id: "w4",
    week: "Week 4",
    preview: "Uterus near pre-pregnancy size. Energy returns in glimpses.",
    bullets: [
      { label: "Uterus recovery", body: "The uterus is nearly back to its pre-pregnancy size by week four." },
      { label: "Energy in waves", body: "You may feel bursts of energy followed by tiredness. Rest when you can." },
      { label: "Hormones settling", body: "Mood may still fluctuate — this is normal as hormones continue to shift." },
    ],
  },
  {
    id: "w6",
    week: "Week 6",
    preview: "Your 6-week check is a key milestone.",
    bullets: [
      { label: "6-week check-up", body: "Your postnatal appointment covers physical recovery, emotional wellbeing, and contraception." },
      { label: "Activity clearance", body: "Clearance for exercise and full activity depends on your individual healing — don't rush." },
      { label: "Ongoing needs", body: "Postpartum care doesn't end at six weeks. Keep checking in with yourself." },
    ],
  },
];

function ProgressiveStageAccordion() {
  const [open, setOpen] = useState<string>("w2");

  return (
    <div
      className="rounded-[16px] overflow-hidden"
      style={{ background: "linear-gradient(106deg, #fffadd 0%, #f8f1f0 100%)", boxShadow: CARD_SHADOW }}
    >
      <p className="text-[13px] uppercase tracking-[0.6px] px-4 pt-4 pb-2" style={{ color: SAGE_LIGHT, fontFamily: "'Quicksand:Bold',sans-serif" }}>
        WHAT TO EXPECT
      </p>

      {/* connector line running along the left edge */}
      <div className="relative">
        <div className="absolute left-[27px] top-0 bottom-0 w-[1.5px] rounded-full" style={{ background: "rgba(119,133,56,0.2)" }} />

        {WEEKLY_STAGES.map((stage, si) => {
          const isOpen = open === stage.id;
          const isLast = si === WEEKLY_STAGES.length - 1;

          return (
            <div key={stage.id} className={isLast ? "" : "border-b"} style={{ borderColor: "rgba(119,133,56,0.1)" }}>
              {/* stage header row — always visible */}
              <button
                onClick={() => setOpen(isOpen ? "" : stage.id)}
                className="w-full flex items-center gap-3 px-4 py-3 text-left"
                aria-expanded={isOpen}
              >
                {/* milestone dot */}
                <span
                  className="shrink-0 flex h-[18px] w-[18px] items-center justify-center rounded-full border-[2px] transition-colors duration-200 z-10"
                  style={{
                    background: isOpen ? SAGE : CREAM,
                    borderColor: isOpen ? SAGE : "rgba(119,133,56,0.35)",
                  }}
                >
                  {isOpen && <span className="w-[6px] h-[6px] rounded-full bg-white" />}
                </span>

                <div className="flex-1 min-w-0">
                  <p
                    className="text-[14px] transition-colors duration-200"
                    style={{
                      fontFamily: "'Quicksand:Bold',sans-serif",
                      color: isOpen ? SAGE : "#8a9470",
                    }}
                  >
                    {stage.week}
                    {si === 0 && !isOpen && (
                      <span className="ml-2 text-[11px] rounded-full px-2 py-0.5" style={{ background: "rgba(119,133,56,0.12)", color: SAGE_LIGHT, fontFamily: "'Quicksand:SemiBold',sans-serif" }}>
                        primary focus
                      </span>
                    )}
                  </p>
                  <AnimatePresence initial={false}>
                    {!isOpen && (
                      <motion.p
                        key="preview"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-[13px] mt-0.5 truncate"
                        style={{ color: "#9aa67c", fontFamily: "'Quicksand:Regular',sans-serif" }}
                      >
                        {stage.preview}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="shrink-0"
                >
                  <ChevronDown size={16} style={{ color: isOpen ? SAGE : "#9aa67c" }} />
                </motion.span>
              </button>

              {/* expanded content — smooth accordion */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
                    style={{ overflow: "hidden" }}
                  >
                    <div className="pl-[52px] pr-4 pb-4 space-y-3">
                      {stage.bullets.map((b, bi) => (
                        <motion.div
                          key={b.label}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: 0.06 + bi * 0.07, ease: "easeOut" }}
                        >
                          <p className="text-[13px] mb-0.5" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: SAGE }}>
                            {b.label}
                          </p>
                          <p className="text-[14px] leading-[1.6]" style={{ color: "#3f5932", fontFamily: "'Quicksand:Regular',sans-serif" }}>
                            {b.body}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function getInitialStage(birthDate?: string): number {
  if (!birthDate) return 2;
  const days = daysPostpartum(birthDate);
  if (days <= 1) return 0;
  if (days <= 7) return 1;
  if (days <= 42) return 2;
  return 3;
}

function StageGuideTab({ onNavigate, checklistDone, birthDate }: { onNavigate: (s: InsightSubScreen) => void; checklistDone: number; birthDate?: string }) {
  const [stageIdx, setStageIdx] = useState(() => getInitialStage(birthDate));
  const info = STAGE_INFO[stageIdx];
  const totalChecklist = 7;

  return (
    <div className="px-4 pt-3 pb-[116px] space-y-3">
      {/* stage pill timeline — matches wireframe: pills connected by dashed lines */}
      <div className="flex items-center w-full">
        {STAGES.map((s, i) => (
          <div key={i} className="flex items-center flex-1">
            <button
              onClick={() => setStageIdx(i)}
              className="shrink-0 rounded-full px-2.5 py-1 text-[13px] transition-all duration-200 whitespace-nowrap"
              style={{
                background: stageIdx === i ? SAGE : "rgba(119,133,56,0.12)",
                color: stageIdx === i ? "#fff" : SAGE,
                fontFamily: "'Quicksand:SemiBold',sans-serif",
                border: stageIdx === i ? `1.5px solid ${SAGE}` : "1.5px solid rgba(119,133,56,0.25)",
              }}
            >
              {s.label}
            </button>
            {i < STAGES.length - 1 && (
              <div className="flex-1 mx-1">
                <svg width="100%" height="2">
                  <line x1="0" y1="1" x2="100%" y2="1" stroke={SAGE_LIGHT} strokeWidth="1" strokeDasharray="3 3" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* "What to expect" — interactive progressive disclosure accordion */}
      <ProgressiveStageAccordion />

      {/* PPD alert card — styled softly per Mantra, keeping wireframe structure */}
      <div
        className="rounded-[16px] px-4 py-3 flex gap-3 items-center"
        style={{ background: "#fff5f8", border: "1.5px solid #ffa8ca" }}
      >
        <AlertCircle size={16} className="shrink-0" style={{ color: "#d56a93" }} />
        <p className="text-[14px] leading-[1.5]" style={{ color: "#b25b7f", fontFamily: "'Inter',sans-serif" }}>
          {info.alert}
        </p>
      </div>

      {/* Checklist card — full width, wireframe layout */}
      <button
        onClick={() => onNavigate("checklist")}
        className="w-full rounded-[16px] flex items-center gap-3 px-4 py-3 transition-all active:scale-[0.98]"
        style={{ background: "linear-gradient(110deg, #f4f6ee 0%, #eef2e2 100%)", border: "1px solid rgba(119,133,56,0.2)", boxShadow: CARD_SHADOW }}
      >
        <DonutProgress done={checklistDone} total={totalChecklist} />
        <div className="flex-1 text-left">
          <p className="text-[16px]" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", fontWeight: 600, color: "#2a3a0a" }}>
            Checklist
          </p>
        </div>
        <ChevronRight size={18} color={SAGE} />
      </button>

      {/* Eat & Drink + Exercise — side-by-side cards matching wireframe */}
      <div className="grid grid-cols-2 gap-3">
        {/* Eat & Drink */}
        <button
          onClick={() => onNavigate("eat")}
          className="rounded-[16px] flex flex-col justify-between h-[120px] px-4 pt-5 pb-4 transition-all active:scale-[0.97]"
          style={{ background: "linear-gradient(135deg, #fff8f0 0%, #fdf0e0 100%)", border: "1px solid rgba(192,128,64,0.22)", boxShadow: CARD_SHADOW }}
        >
          <CrayonIcon name="plate" size={30} />
          <p className="text-[14px] text-left mt-auto" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", fontWeight: 600, color: "#3a200a" }}>
            Eat & Drink
          </p>
        </button>

        {/* Exercise */}
        <button
          onClick={() => onNavigate("exercise")}
          className="rounded-[16px] flex flex-col justify-between h-[120px] px-4 pt-5 pb-4 transition-all active:scale-[0.97]"
          style={{ background: "linear-gradient(135deg, #f4f0ff 0%, #eae8ff 100%)", border: "1px solid rgba(130,87,179,0.22)", boxShadow: CARD_SHADOW }}
        >
          <CrayonIcon name="lotus" size={30} />
          <p className="text-[14px] text-left mt-auto" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", fontWeight: 600, color: "#3a2a5a" }}>
            Exercise
          </p>
        </button>
      </div>
    </div>
  );
}

// ─── Checklist sub-screen ────────────────────────────────────────────────────
const CHECKLIST_ITEMS = [
  { id: 1, text: "Complete daily check-in", sub: "", done: true },
  { id: 2, text: "Prepare your 6-week appointment brief", sub: "Doctor prep → review patterns", done: true },
  { id: 3, text: "Start gentle pelvic floor exercises", sub: "3 sets of 10 daily from week 2", done: true },
  { id: 4, text: "Get outside at least once today", sub: "Sunlight supports mood regulation", done: false },
  { id: 5, text: "Eat one nourishing meal with protein", sub: "Not just snacks – a real plate", done: false },
  { id: 6, text: "Share a tip with your support circle", sub: "Abu and Mom benefit from guidance too", done: false },
  { id: 7, text: "Rest without guilt", sub: "Recovery is not linear. Some days are harder", done: false },
];

function ChecklistScreen({ onBack, onDoneChange }: { onBack: () => void; onDoneChange?: (n: number) => void }) {
  const [items, setItems] = useState(CHECKLIST_ITEMS);
  const doneCount = items.filter((i) => i.done).length;
  const total = items.length;
  const pct = doneCount / total;

  // report progress to the parent after render (never during a state updater /
  // render pass — that triggers "setState while rendering")
  useEffect(() => {
    onDoneChange?.(doneCount);
  }, [doneCount, onDoneChange]);

  const toggle = (id: number) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));

  return (
    <div className="px-5 pt-4 pb-6 space-y-4">
      {/* progress card */}
      <div
        className="rounded-[20px] p-4"
        style={{ background: CREAM, boxShadow: CARD_SHADOW }}
      >
        <div className="flex items-center justify-between mb-3">
          <p className="text-[13px]" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: SAGE }}>
            {doneCount} of {total} done
          </p>
          <p className="text-[13px]" style={{ color: SAGE_LIGHT, fontFamily: "'Quicksand:Regular',sans-serif" }}>
            {Math.round(pct * 100)}%
          </p>
        </div>
        {/* progress bar */}
        <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(119,133,56,0.15)" }}>
          <motion.div
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${BLUSH}, ${SAGE})` }}
            animate={{ width: `${pct * 100}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>
      </div>

      {/* checklist items */}
      <div
        className="rounded-[20px] overflow-hidden"
        style={{ background: CREAM, boxShadow: CARD_SHADOW }}
      >
        {items.map((item, idx) => (
          <button
            key={item.id}
            onClick={() => toggle(item.id)}
            className="w-full flex items-start gap-3 px-4 py-3.5 text-left transition-colors active:bg-sage-50"
            style={{ borderBottom: idx < items.length - 1 ? "1px solid rgba(119,133,56,0.1)" : "none" }}
          >
            {/* checkbox */}
            <div
              className="shrink-0 mt-0.5 w-5 h-5 rounded-[5px] flex items-center justify-center transition-all duration-200"
              style={{
                background: item.done ? SAGE : "transparent",
                border: `1.5px solid ${item.done ? SAGE : "rgba(119,133,56,0.4)"}`,
              }}
            >
              {item.done && <Check size={12} color="#fff" strokeWidth={2.5} />}
            </div>
            {/* text */}
            <div className="flex-1 min-w-0">
              <p
                className="text-[13px]"
                style={{
                  fontFamily: "'Quicksand:SemiBold',sans-serif",
                  color: item.done ? SAGE_LIGHT : "#2a3a0a",
                  textDecoration: item.done ? "line-through" : "none",
                }}
              >
                {item.text}
              </p>
              {item.sub && (
                <p className="text-[13px] mt-0.5" style={{ color: "#aaa", fontFamily: "'Quicksand:Regular',sans-serif" }}>
                  {item.sub}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Eat & Drink sub-screen ──────────────────────────────────────────────────
const EAT_DRINK_ITEMS: {
  section: string;
  items: { icon: CrayonIconName; iconColor: string; title: string; desc: string; bg: string }[];
}[] = [
  {
    section: "WHAT TO DRINK",
    items: [
      { icon: "droplet",  iconColor: "#4ec1f5", title: "Water with lemon", desc: "Hydration + vitamin C for healing", bg: "#eef6fb" },
      { icon: "teacup",   iconColor: "#7db240", title: "Chamomile or ashwagandha tea", desc: "Stress and cortisol support", bg: "#f0f8ee" },
      { icon: "smoothie", iconColor: "#58a12f", title: "Green smoothie", desc: "Folate, iron, fibre back on the menu", bg: "#f0fbf5" },
      { icon: "milk",     iconColor: "#b08fd0", title: "Milk or calcium drink", desc: "Bone replenishment while breastfeeding", bg: "#f8f0ff" },
    ],
  },
  {
    section: "WHAT TO EAT",
    items: [
      { icon: "fish",      iconColor: "#1b85bc", title: "Oily fish 3× weekly", desc: "Omega-3 reduces PPD risk", bg: "#eef4ff" },
      { icon: "salad",     iconColor: "#58a12f", title: "Leafy greens are back", desc: "Folate, iron, and mood support", bg: "#eef8ee" },
      { icon: "beans",     iconColor: "#a62714", title: "Lentils & legumes", desc: "Iron and protein without heaviness", bg: "#fdf0e8" },
      { icon: "chocolate", iconColor: "#865c50", title: "Dark chocolate", desc: "Magnesium for mood + a treat you deserve", bg: "#f8eef0" },
    ],
  },
];

function EatDrinkScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="px-5 pt-4 pb-[116px] space-y-5">
      {/* focus card */}
      <div className="rounded-[20px] p-4" style={{ background: CREAM, boxShadow: CARD_SHADOW }}>
        <p className="text-[13px] uppercase tracking-[0.8px] mb-1" style={{ color: SAGE_LIGHT, fontFamily: "'Quicksand:Bold',sans-serif" }}>
          Focus this stage
        </p>
        <p className="text-[13px] leading-[1.6]" style={{ color: "#3f3f3f", fontFamily: "'Quicksand:Regular',sans-serif" }}>
          Rebuilding energy, supporting mood, and reintroducing variety.
        </p>
      </div>

      {EAT_DRINK_ITEMS.map((section) => (
        <div key={section.section}>
          <p className="text-[13px] uppercase tracking-[0.8px] mb-2 px-1" style={{ color: SAGE_LIGHT, fontFamily: "'Quicksand:Bold',sans-serif" }}>
            {section.section}
          </p>
          <div className="grid grid-cols-2 gap-3">
            {section.items.map((item) => (
              <div
                key={item.title}
                className="rounded-[16px] p-3"
                style={{ background: item.bg, boxShadow: CARD_SHADOW }}
              >
                <div className="mb-2"><CrayonIcon name={item.icon} size={30} color={item.iconColor} /></div>
                <p className="text-[14px] leading-[1.4]" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: "#2a3a0a" }}>
                  {item.title}
                </p>
                <p className="text-[13px] mt-1.5 leading-[1.5]" style={{ color: "#6a7a50", fontFamily: "'Quicksand:Regular',sans-serif" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Exercise sub-screen ─────────────────────────────────────────────────────
const EXERCISES: {
  icon: CrayonIconName;
  iconColor: string;
  title: string;
  desc: string;
  badge: string;
  badgeColor: string;
  bg: string;
}[] = [
  {
    icon: "lotus",
    iconColor: "#778538",
    title: "Pelvic floor exercises",
    desc: "3 sets of 10 holds (squeeze, lift, hold 3 seconds, release). Build to longer holds over the weeks.",
    badge: "From week 2",
    badgeColor: "#6f7a3c",
    bg: "#f4f6ee",
  },
  {
    icon: "walk",
    iconColor: "#5b9821",
    title: "Short gentle walks",
    desc: "5–10 minutes at first. Fresh air, gentle movement, and a change of scene all support recovery.",
    badge: "From day 2",
    badgeColor: "#4e7a3e",
    bg: "#f0fbf0",
  },
  {
    icon: "stretch",
    iconColor: "#8f6fc0",
    title: "Gentle stretching",
    desc: "Hip flexor and upper back stretches to counteract feeding posture. Hold for 20–30 seconds, no bouncing.",
    badge: "Week 2+",
    badgeColor: "#6b53a0",
    bg: "#f4f0ff",
  },
  {
    icon: "breath",
    iconColor: "#4ea0c8",
    title: "Diaphragmatic breathing",
    desc: "Reconnect with deep belly breathing to activate your core safely before any abdominal exercise.",
    badge: "Day 1+",
    badgeColor: "#3f7a9c",
    bg: "#eef6ff",
  },
];

function ExerciseScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="px-5 pt-4 space-y-4" style={{ paddingBottom: 116 }}>
      {/* focus card */}
      <div className="rounded-[20px] p-4" style={{ background: CREAM, boxShadow: CARD_SHADOW }}>
        <p className="text-[13px] uppercase tracking-[0.8px] mb-1" style={{ color: SAGE_LIGHT, fontFamily: "'Quicksand:Bold',sans-serif" }}>
          Focus this stage
        </p>
        <p className="text-[13px] leading-[1.6]" style={{ color: "#3f3f3f", fontFamily: "'Quicksand:Regular',sans-serif" }}>
          Gentle, progressive movement. Stop immediately if you feel pressure, leaking, or pain.
        </p>
      </div>

      {/* soft warning */}
      <div
        className="rounded-[20px] p-4 flex gap-3 items-start"
        style={{ background: "#fff8f0", border: "1.5px solid #ffd0a0", boxShadow: "0 2px 8px rgba(255,180,100,0.15)" }}
      >
        <AlertCircle size={16} className="shrink-0 mt-0.5" style={{ color: "#e08040" }} />
        <p className="text-[14px] leading-[1.5]" style={{ color: "#888", fontFamily: "'Quicksand:Regular',sans-serif" }}>
          If you had a C-section or complications, wait for your provider's clearance before starting any exercises beyond breathing and walking.
        </p>
      </div>

      {/* exercise cards — all info always visible */}
      <div className="space-y-3">
        {EXERCISES.map((ex, i) => (
          <div
            key={i}
            className="w-full rounded-[20px] p-4"
            style={{ background: ex.bg, boxShadow: CARD_SHADOW }}
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(255,255,255,0.7)" }}>
                <CrayonIcon name={ex.icon} size={24} color={ex.iconColor} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px]" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: "#2a3a0a" }}>
                  {ex.title}
                </p>
                <span
                  className="inline-block rounded-full px-2 py-0.5 text-[13px] mt-0.5"
                  style={{
                    background: ex.badgeColor + "30",
                    color: ex.badgeColor,
                    fontFamily: "'Quicksand:Bold',sans-serif",
                    border: `1px solid ${ex.badgeColor}`,
                  }}
                >
                  {ex.badge}
                </span>
              </div>
            </div>
            <p className="text-[14px] leading-[1.6] mt-3" style={{ color: "#666", fontFamily: "'Quicksand:Regular',sans-serif" }}>
              {ex.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Types ───────────────────────────────────────────────────────────────────
type InsightTab = "trends" | "stage";
type InsightSubScreen = "overview" | "checklist" | "eat" | "exercise";

// ─── Sub-screen header ────────────────────────────────────────────────────────
function SubHeader({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <div className="flex items-center gap-2 px-4 pt-5 pb-3 sticky top-0 z-10 backdrop-blur-md"
      style={{ background: "rgba(244,246,238,0.55)" }}>
      <button
        onClick={onBack}
        className="w-8 h-8 rounded-full flex items-center justify-center"
        style={{ background: "rgba(119,133,56,0.12)" }}
      >
        <ChevronLeft size={18} style={{ color: SAGE }} />
      </button>
      <h2 className="text-[20px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#2a3a0a" }}>
        {title}
      </h2>
    </div>
  );
}

// ─── Main InsightsScreen ─────────────────────────────────────────────────────
export function InsightsScreen({
  emotions,
  hasCheckIn,
  gs,
  role = "mother",
  onSwitchRole,
  birthDate,
}: {
  emotions: string[];
  hasCheckIn: boolean;
  gs: GlobalState;
  role?: Role;
  onSwitchRole?: () => void;
  birthDate?: string;
}) {
  const rm = roleMeta(role);
  const [tab, setTab] = useState<InsightTab>("trends");
  const [subScreen, setSubScreen] = useState<InsightSubScreen>("overview");
  const [checklistDone, setChecklistDone] = useState(3);

  const isOverview = subScreen === "overview";

  const subTitle: Record<InsightSubScreen, string> = {
    overview: "Insights",
    checklist: "Checklist",
    eat: "Eat & Drink",
    exercise: "Exercise",
  };

  return (
    <motion.div
      className="relative w-full h-full overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      style={{ background: "transparent" }}
    >
      <AnimatePresence mode="popLayout">
        {isOverview ? (
          <motion.div
            key="overview"
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -30, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
          >
            {/* header */}
            <div className="px-5 pt-[64px] pb-2">
              <h1 className="text-[26px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#2a3a0a" }}>
                Insights
              </h1>
              {onSwitchRole && (
                <button
                  onClick={onSwitchRole}
                  className="mt-1.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 active:scale-95"
                  style={{ background: `${rm.accent}26`, border: `1px solid ${rm.accent}` }}
                >
                  <span className="text-[13px] leading-none">{rm.emoji}</span>
                  <span className="text-[13px] leading-none" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: "#2a3a0a" }}>
                    Viewing as: {rm.label} · Switch
                  </span>
                </button>
              )}
            </div>

            {/* tabs — full-width 2-column control */}
            <div className="px-5 pb-3 grid grid-cols-2 gap-3">
              {(["trends", "stage"] as InsightTab[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className="rounded-full py-3 text-[16px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3f5932] focus-visible:ring-offset-2"
                  style={{
                    background: tab === t ? SAGE : "rgba(119,133,56,0.14)",
                    color: tab === t ? "#fff" : SAGE,
                    fontFamily: "'Quicksand:Bold',sans-serif",
                    fontWeight: tab === t ? 700 : 600,
                  }}
                >
                  {t === "trends" ? "Trends" : "Stage Guide"}
                </button>
              ))}
            </div>

            {/* tab content */}
            <AnimatePresence mode="popLayout">
              {tab === "trends" ? (
                <motion.div
                  key="trends"
                  className="overflow-y-auto"
                  style={{ maxHeight: "calc(100vh - 160px)" }}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.22, ease: "easeInOut" }}
                >
                  <TrendsTab emotions={emotions} hasCheckIn={hasCheckIn} gs={gs} role={role} onGoToStage={() => setTab("stage")} />
                </motion.div>
              ) : (
                <motion.div
                  key="stage"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.22, ease: "easeInOut" }}
                >
                  <StageGuideTab onNavigate={setSubScreen} checklistDone={checklistDone} birthDate={birthDate} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key={subScreen}
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 60, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
          >
            <SubHeader title={subTitle[subScreen]} onBack={() => setSubScreen("overview")} />
            {subScreen === "checklist" && <ChecklistScreen onBack={() => setSubScreen("overview")} onDoneChange={setChecklistDone} />}
            {subScreen === "eat" && <EatDrinkScreen onBack={() => setSubScreen("overview")} />}
            {subScreen === "exercise" && <ExerciseScreen onBack={() => setSubScreen("overview")} />}
          </motion.div>
        )}
      </AnimatePresence>

      {/* bottom padding spacer */}
      <div className="h-6" />
    </motion.div>
  );
}
