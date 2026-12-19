import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import vaseImg from "../../imports/Frame191/8dc4b03f7c12fa86386cbb1dd1e1d8db9552ff0c.png";
import lilyYellow from "../../imports/Frame191/a807dd65882d4c9d84741412aa2d54d5e680815e.png";
import lilyPink from "../../imports/Frame191/2a11cc2fe0401666de6d577bba90283fb73a39e6.png";
import lilyPale from "../../imports/Frame191/61a40f4592ff7d399c2991c4f3c3d4d0c08d9211.png";
import lilyPeach from "../../imports/Frame191/fba455846fc3d7c223e4ef047f798122acfc6bb2.png";

const LILIES = [lilyYellow, lilyPink, lilyPale, lilyPeach];

const MAX_FLOWERS = 7;

/**
 * Fixed bouquet slots. Each check-in fills the next slot in this order so the
 * bouquet grows outward in a balanced fan (centre → sides → front). Variation in
 * colour, scale, rotation and horizontal position keeps it looking natural.
 *
 * IMPORTANT: this is a warm record of check-ins, NOT a recovery score. None of
 * these values encode mood, symptoms, streaks, success or failure — they are
 * purely decorative arrangement.
 */
const SLOTS: {
  x: number; // small horizontal jitter from the shared neck pivot (px)
  rotate: number; // fan rotation (deg) — spreads the heads, bases stay converged
  scale: number;
  z: number;
  color: number; // index into LILIES
}[] = [
  { x: 0, rotate: 0, scale: 1.0, z: 3, color: 0 },
  { x: -5, rotate: -21, scale: 0.92, z: 2, color: 1 },
  { x: 6, rotate: 19, scale: 0.94, z: 2, color: 2 },
  { x: -9, rotate: -41, scale: 0.82, z: 1, color: 3 },
  { x: 9, rotate: 33, scale: 0.84, z: 1, color: 0 },
  { x: -4, rotate: -10, scale: 1.02, z: 4, color: 2 },
  { x: 5, rotate: 11, scale: 1.04, z: 5, color: 1 },
];

export function CheckInBouquet({ count }: { count: number }) {
  const reduce = useReducedMotion();
  const n = Math.max(0, Math.min(MAX_FLOWERS, count));

  const label =
    n === 0
      ? "No check-ins yet this week. Your bouquet starts with today's check-in."
      : `${n} check-in${n === 1 ? "" : "s"} completed this week.`;

  const caption =
    n === 0
      ? "Your bouquet starts with today's check-in."
      : n >= MAX_FLOWERS
        ? "A week of showing up for yourself."
        : `${n} check-in${n === 1 ? "" : "s"} this week.`;

  // slots filled, in fill order (each with a stable key so only new flowers animate)
  const flowers = useMemo(() => SLOTS.slice(0, n), [n]);

  return (
    <div>
      <div
        className="relative mx-auto"
        style={{ width: 250, height: 250 }}
        role="img"
        aria-label={label}
      >
        {/* soft pink glow — palette accent, kept subtle */}
        <div
          className="pointer-events-none absolute left-1/2 top-[86px] h-[150px] w-[190px] -translate-x-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(255,168,202,0.28), rgba(255,168,202,0) 72%)",
            filter: "blur(6px)",
          }}
          aria-hidden
        />

        {/* LAYER 1 — vase base */}
        <img
          src={vaseImg}
          alt=""
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/2 h-[124px] w-[124px] -translate-x-1/2 object-contain"
        />

        {/* LAYER 2 — lilies with stems */}
        <AnimatePresence>
          {flowers.map((slot, i) => (
            <motion.img
              key={i}
              src={LILIES[slot.color]}
              alt=""
              aria-hidden
              className="pointer-events-none absolute bottom-[70px] left-1/2 h-[186px] w-[148px] object-contain"
              style={{ zIndex: slot.z, transformOrigin: "50% 100%" }}
              initial={
                reduce
                  ? { opacity: 1, x: slot.x - 74, y: 0, rotate: slot.rotate, scale: slot.scale }
                  : { opacity: 0, x: slot.x - 74, y: 26, rotate: slot.rotate, scale: slot.scale * 0.6 }
              }
              animate={{
                opacity: 1,
                x: slot.x - 74,
                y: 0,
                rotate: slot.rotate,
                scale: slot.scale,
              }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: i === n - 1 ? 0 : i * 0.08 }
              }
            />
          ))}
        </AnimatePresence>

        {/* LAYER 3 — front-rim overlay (clipped copy of the vase, above the stems)
            so every stem stays visually contained inside the vase */}
        <img
          src={vaseImg}
          alt=""
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/2 h-[124px] w-[124px] -translate-x-1/2 object-contain"
          style={{ zIndex: 10, clipPath: "inset(24% 0 0 0)" }}
        />
      </div>

      {/* lotus row — exact count of unique days checked in this week */}
      <LotusRow count={n} />

      <p
        className="mt-1.5 text-center text-[14px] leading-[20px] text-[#3f5932]"
        style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
      >
        {caption}
      </p>
    </div>
  );
}

/* single lotus bud — soft, outline-free, in Mantra's crayon-pastel style */
function Lotus({ color, size = 16 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <g fill={color}>
        <path d="M12 4C14.3 9 14.3 15 12 21C9.7 15 9.7 9 12 4Z" />
        <path d="M12 21C8 17.4 5.6 12.8 5 7.8C9.6 9.3 11.5 14 12 21Z" />
        <path d="M12 21C16 17.4 18.4 12.8 19 7.8C14.4 9.3 12.5 14 12 21Z" />
      </g>
    </svg>
  );
}

/**
 * Seven lotus buds = the seven days of the current week. Filled left→right for
 * each unique day checked in. A gentle record of showing up — not a score.
 */
function LotusRow({ count }: { count: number }) {
  const reduce = useReducedMotion();
  const n = Math.max(0, Math.min(MAX_FLOWERS, count));

  const FILLED = "#ff6fa5"; // rich pink — completed
  const EMPTY = "#ffc1d6"; // pale pink — incomplete (rendered at low opacity)

  // track which bud just became filled so only that one blooms in
  const prev = useRef(n);
  const [bloomIdx, setBloomIdx] = useState(-1);
  useEffect(() => {
    if (n > prev.current) setBloomIdx(n - 1);
    prev.current = n;
  }, [n]);

  return (
    <div
      className="mt-3 flex items-center justify-center gap-2"
      role="img"
      aria-label={`${n} of ${MAX_FLOWERS} days checked in this week.`}
    >
      {Array.from({ length: MAX_FLOWERS }).map((_, i) => {
        const filled = i < n;
        const isNew = filled && i === bloomIdx;
        return (
          <motion.div
            key={i}
            initial={false}
            animate={isNew && !reduce ? { scale: [0.4, 1.15, 1], opacity: [0, 1, 1] } : { scale: 1 }}
            transition={isNew && !reduce ? { duration: 0.32, ease: "easeOut" } : { duration: 0 }}
            style={{ opacity: filled ? 1 : 0.28 }}
          >
            <Lotus color={filled ? FILLED : EMPTY} />
          </motion.div>
        );
      })}
    </div>
  );
}
