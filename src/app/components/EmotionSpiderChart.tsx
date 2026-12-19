import svgPaths from "../../imports/DailyCheckin1-4/svg-t5hscm24de";
import { CrayonIcon, type CrayonIconName } from "./CrayonIcon";

/* shared design tokens (match the check-in + home screens) */
const PINK = "#ffa8ca";
const GREEN = "#3f5932";

// ── Emotion spider chart nodes (mirrors Figma DailyCheckin1-4 layout) ────────
export const EMOTION_NODES: { v: string; icon: CrayonIconName; angle: number }[] = [
  { v: "Anxious",     icon: "anxious",     angle: -90  }, // top
  { v: "Numb",        icon: "fog",         angle: -45  }, // top-right
  { v: "Faking",      icon: "neutral",     angle: 0    }, // right
  { v: "Self-doubt",  icon: "thought",     angle: 45   }, // bottom-right
  { v: "Calm",        icon: "leaf",        angle: 90   }, // bottom
  { v: "Overwhelmed", icon: "overwhelmed", angle: 135  }, // bottom-left
  { v: "Invisible",   icon: "invisible",   angle: 180  }, // left
  { v: "Lonely",      icon: "lonely",      angle: -135 }, // top-left
];

export function octagonPoints(cx: number, cy: number, r: number): string {
  return Array.from({ length: 8 }, (_, i) => {
    const a = (i * 45 - 90) * (Math.PI / 180);
    return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
  }).join(" ");
}

/**
 * The flower/octagon emotion radar.
 *
 * `interactive` (default) renders tappable emotion buttons around the chart and
 * toggles selection via `onToggle` — this is the daily check-in behaviour.
 *
 * When `interactive` is false the exact same petals/octagon are drawn but every
 * surrounding label is a static span (no tap targets), so it reads as a
 * read-only summary of the emotions already recorded.
 *
 * `scale` shrinks the whole composition (chart + labels) uniformly, so the
 * summary version can sit neatly inside a card.
 */
export function EmotionSpiderChart({
  emotions,
  onToggle,
  interactive = true,
  scale = 1,
  wheel = false,
}: {
  emotions: Set<string>;
  onToggle?: (v: string) => void;
  interactive?: boolean;
  scale?: number;
  wheel?: boolean;
}) {
  const SIZE = 288;
  const CX = SIZE / 2;
  const CY = SIZE / 2;
  const MAX_R = 118;
  const RINGS = 5;
  const FULL = SIZE + 80;

  const selectedPoly = EMOTION_NODES.map((n, i) => {
    const r = emotions.has(n.v) ? MAX_R : 0;
    const a = (i * 45 - 90) * (Math.PI / 180);
    return `${CX + r * Math.cos(a)},${CY + r * Math.sin(a)}`;
  }).join(" ");

  // ── Pie-wheel variant (check-in only) ─────────────────────────────────────
  if (wheel) {
    const outerR = 145;
    const innerR = 48;
    const cx = FULL / 2;
    const cy = FULL / 2;
    const wheelSize = (outerR + 10) * 2;

    return (
      <div className="w-full grid grid-cols-2 gap-2">
        {EMOTION_NODES.map((n) => {
          const on = emotions.has(n.v);
          return (
            <button
              key={n.v}
              onClick={interactive ? () => onToggle?.(n.v) : undefined}
              disabled={!interactive}
              className="flex items-center gap-2 rounded-[14px] pl-2.5 pr-2.5 py-2.5 text-left transition-all duration-150 active:scale-[0.97] overflow-hidden backdrop-blur-[12px]"
              style={{
                background: on ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.42)",
                border: `1.5px solid ${on ? "rgba(255,168,202,0.70)" : "rgba(255,255,255,0.62)"}`,
                boxShadow: on
                  ? "0 2px 12px rgba(255,168,202,0.18), inset 0 1px 0 rgba(255,255,255,0.75)"
                  : "0 2px 8px rgba(63,89,50,0.06), inset 0 1px 0 rgba(255,255,255,0.70)",
              }}
            >
              <span
                className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full"
                style={{ background: on ? "rgba(255,168,202,0.4)" : "rgba(255,255,255,0.6)" }}
              >
                <CrayonIcon name={n.icon} size={20} color={on ? "#c0507e" : undefined} />
              </span>
              <span
                className="flex-1 min-w-0 text-[12px] leading-tight"
                style={{
                  fontFamily: "'Quicksand:SemiBold', sans-serif",
                  color: on ? "#c0507e" : GREEN,
                  fontWeight: on ? 700 : 500,
                }}
              >
                {n.v}
              </span>
              <span
                className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] transition-all duration-150"
                style={{
                  background: on ? "#ffa8ca" : "transparent",
                  border: `1.5px solid ${on ? "#ffa8ca" : "#bbb"}`,
                }}
              >
                {on && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  // ── Original octagon radar (insights tab) ─────────────────────────────────
  return (
    <div className="mx-auto" style={{ width: FULL * scale, height: FULL * scale }}>
      <div
        className="relative"
        style={{ width: FULL, height: FULL, transform: `scale(${scale})`, transformOrigin: "top left" }}
      >
        <svg
          width={FULL}
          height={FULL}
          viewBox={`-40 -40 ${FULL} ${FULL}`}
          className="absolute inset-0"
        >
          {Array.from({ length: RINGS }, (_, i) => (
            <polygon
              key={i}
              points={octagonPoints(CX, CY, (MAX_R * (i + 1)) / RINGS)}
              fill="none"
              stroke="#c3d4a4"
              strokeWidth="1"
            />
          ))}

          {EMOTION_NODES.map((n, i) => {
            const a = (i * 45 - 90) * (Math.PI / 180);
            return (
              <line
                key={n.v}
                x1={CX} y1={CY}
                x2={CX + MAX_R * Math.cos(a)}
                y2={CY + MAX_R * Math.sin(a)}
                stroke="#c3d4a4"
                strokeWidth="1"
              />
            );
          })}

          {EMOTION_NODES.map((n) => {
            const on = emotions.has(n.v);
            const sx = 22 / 32;
            const sy = 100 / 148;
            const tx = CX - 16 * sx;
            const ty = CY - 146.85 * sy;
            return (
              <g key={n.v} transform={`rotate(${n.angle + 90}, ${CX}, ${CY})`}>
                <path
                  d={svgPaths.pa699580}
                  fill={on ? "rgba(255,168,202,0.65)" : "rgba(217,217,217,0.45)"}
                  stroke={on ? PINK : "#D9D9D9"}
                  strokeWidth="0.6"
                  transform={`translate(${tx}, ${ty}) scale(${sx}, ${sy})`}
                  style={{ transition: "fill 0.2s ease, stroke 0.2s ease" }}
                />
                <circle
                  cx={CX} cy={CY - 95} r="3.5"
                  fill={on ? "rgba(255,168,202,0.8)" : "rgba(217,217,217,0.5)"}
                  stroke={on ? PINK : "#CCCCCC"}
                  strokeWidth="1"
                  style={{ transition: "fill 0.2s ease, stroke 0.2s ease" }}
                />
              </g>
            );
          })}

          {emotions.size > 0 && (
            <polygon
              points={selectedPoly}
              fill="rgba(255,168,202,0.25)"
              stroke={PINK}
              strokeWidth="1.5"
            />
          )}

          <g transform={`translate(${CX - 24}, ${CY - 24})`}>
            <svg width="48" height="48" viewBox="0 0 48 48">
              <path d={svgPaths.p14f95d00} fill="rgba(217,217,217,0.5)" stroke="#D9D9D9" strokeWidth="0.6" />
            </svg>
          </g>
        </svg>

        {EMOTION_NODES.map((n) => {
          const a = (n.angle * Math.PI) / 180;
          const ICON_R = MAX_R + 36;
          const x = CX + ICON_R * Math.cos(a) + 40;
          const y = CY + ICON_R * Math.sin(a) + 40;
          const on = emotions.has(n.v);

          const inner = (
            <>
              <span
                className="flex h-[36px] w-[36px] items-center justify-center rounded-full transition-colors duration-150"
                style={{ background: on ? "rgba(255,168,202,0.35)" : "rgba(255,255,255,0.55)" }}
              >
                <CrayonIcon name={n.icon} size={22} color={on ? "#c0507e" : undefined} />
              </span>
              <span
                className="text-[13px] leading-tight"
                style={{
                  fontFamily: "'Inter:Regular', sans-serif",
                  color: on ? GREEN : "#4a4a4a",
                  fontWeight: on ? 600 : 400,
                }}
              >
                {n.v}
              </span>
            </>
          );

          if (!interactive) {
            return (
              <div
                key={n.v}
                className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-0.5"
                style={{ left: x, top: y }}
              >
                {inner}
              </div>
            );
          }

          return (
            <button
              key={n.v}
              onClick={() => onToggle?.(n.v)}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-0.5 transition-transform active:scale-90"
              style={{ left: x, top: y }}
            >
              {inner}
            </button>
          );
        })}
      </div>
    </div>
  );
}
