import React, { useMemo } from "react";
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
          className="pointer-events-none absolute bottom-0 left-1/2 h-[150px] w-[150px] -translate-x-1/2 object-contain"
        />

        {/* LAYER 2 — lilies with stems */}
        <AnimatePresence>
          {flowers.map((slot, i) => (
            <motion.img
              key={i}
              src={LILIES[slot.color]}
              alt=""
              aria-hidden
              className="pointer-events-none absolute bottom-[112px] left-1/2 h-[150px] w-[120px] object-contain"
              style={{ zIndex: slot.z, transformOrigin: "50% 100%" }}
              initial={
                reduce
                  ? { opacity: 1, x: slot.x - 60, y: 0, rotate: slot.rotate, scale: slot.scale }
                  : { opacity: 0, x: slot.x - 60, y: 26, rotate: slot.rotate, scale: slot.scale * 0.6 }
              }
              animate={{
                opacity: 1,
                x: slot.x - 60,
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
          className="pointer-events-none absolute bottom-0 left-1/2 h-[150px] w-[150px] -translate-x-1/2 object-contain"
          style={{ zIndex: 10, clipPath: "inset(24% 0 0 0)" }}
        />
      </div>

      <p
        className="mt-1 text-center text-[14px] leading-[20px] text-[#3f5932]"
        style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
      >
        {caption}
      </p>
    </div>
  );
}
