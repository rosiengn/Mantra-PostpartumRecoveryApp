import { useEffect } from "react";
import { motion } from "motion/react";
import img71  from "../../imports/Transition-1/a75e7ad85e260ce38edd0371702ba9f23c6931d0.png";
import img31  from "../../imports/Transition-1/85c4b7e71cb53f8d870297b863c86895e497147e.png";
import img92  from "../../imports/Transition-1/285edbb85128eb33d632554b5950bffbd7d3d13b.png";
import img121 from "../../imports/Transition-1/4fb9fe2cfa5ddf763e563554aab8fa1ddbf9b7a6.png";
import img111 from "../../imports/Transition-1/e6bd18c60d4387f4736eded695411d9e31d4fd83.png";
import img113 from "../../imports/Transition-1/9bbb0ddf29aa6c501b19c3887da6750667af21d7.png";
import img21  from "../../imports/Transition-1/e21dc4da8dceb22b76401b9985c7cdad95c6771a.png";
import img102 from "../../imports/Transition-1/58749777cca62d8ec3dbbfea162874d36824a4dc.png";
import img41  from "../../imports/Transition-1/5a6953a403f9db9a1775d808fb70096862dc8dbf.png";
import img1111 from "../../imports/Transition-1/31a68894425a00ef865ab8b498a8c8620cda39f0.png";

/**
 * Lily bloom / falling-petal transition.
 *
 * A calming, magical-realism moment that plays right after the daily check-in is
 * submitted — "your state has been processed and reflected back as a living
 * system." Three softly-overlapping phases, all on slow ease-in-out:
 *
 *   Phase 1 (0–0.5s)   submission glow — warm light fades up, the UI behind
 *                      blurs through the overlay, the centre lily breathes.
 *   Phase 2 (0.5–2s)   bloom — lilies unfurl outward from the centre in
 *                      layered, slightly asymmetric motion (organic growth).
 *   Phase 3 (1.5–3s)   fall — soft petals detach and drift down with a
 *                      wind-like horizontal sway, fading as they go.
 *
 * The whole overlay then fades out, revealing the updated screen behind it.
 */

const TOTAL = 3200; // ms — full sequence length
const FADE_OUT = 600; // ms — closing fade that reveals the updated UI

const cx = 201; // phone-frame centre (402 / 2)
const cy = 437;
const FRAME_W = 402;
const FRAME_H = 874;

/** a lily tile in the full-screen field (phase 2) */
type BloomCfg = {
  src: string;
  x: number; // centre position, px
  y: number;
  size: number;
  rot: number;
  delay: number; // bloom start offset, s
  flip: boolean;
};

/* A dense, jittered field of lilies that overflows every edge so the screen is
 * completely filled (no empty space). Generated once, deterministically, on a
 * tight grid with oversized overlapping tiles. Each tile blooms in with a delay
 * that radiates from the centre outward, keeping the "unfurl from the middle"
 * feel while covering the whole frame. */
const LILY_IMGS = [img113, img31, img21, img111, img102, img92, img41, img121, img1111, img71];

const BLOOM: BloomCfg[] = (() => {
  const out: BloomCfg[] = [];
  let seed = 7;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const STEP = 78; // grid spacing — smaller than tile size so tiles overlap
  let idx = 0;
  for (let row = -1; row * STEP < FRAME_H + STEP; row++) {
    for (let col = -1; col * STEP < FRAME_W + STEP; col++) {
      const x = col * STEP + (row % 2 ? STEP / 2 : 0) + (rnd() - 0.5) * 46;
      const y = row * STEP + (rnd() - 0.5) * 46;
      const size = 165 + rnd() * 85;
      const dist = Math.hypot(x - cx, y - cy);
      out.push({
        src: LILY_IMGS[idx % LILY_IMGS.length],
        x,
        y,
        size,
        rot: rnd() * 360,
        flip: rnd() > 0.5,
        delay: 0.1 + dist / 1100, // radiates outward from centre
      });
      idx++;
    }
  }
  return out;
})();

/** a petal that detaches and drifts down (phase 3) */
type FallCfg = {
  src: string;
  startX: number; // px from centre, horizontal
  startY: number; // px from centre, vertical (negative = above)
  size: number;
  sway: number; // horizontal drift amplitude
  fallTo: number; // vertical travel
  rot: number; // rotation drift
  delay: number; // start offset, s
  dur: number; // fall duration, s
};

const FALL: FallCfg[] = [
  { src: img121, startX: -70, startY: -120, size: 64, sway: 34, fallTo: 520, rot: -40, delay: 1.5, dur: 2.0 },
  { src: img102, startX: 64, startY: -150, size: 56, sway: -42, fallTo: 560, rot: 55, delay: 1.65, dur: 2.1 },
  { src: img92, startX: -110, startY: -60, size: 50, sway: 38, fallTo: 540, rot: -30, delay: 1.8, dur: 1.9 },
  { src: img41, startX: 120, startY: -90, size: 60, sway: -36, fallTo: 580, rot: 48, delay: 1.55, dur: 2.2 },
  { src: img121, startX: 18, startY: -180, size: 46, sway: 30, fallTo: 600, rot: -52, delay: 1.95, dur: 2.0 },
  { src: img102, startX: -150, startY: -140, size: 52, sway: 44, fallTo: 560, rot: 36, delay: 1.75, dur: 2.15 },
  { src: img92, startX: 150, startY: -50, size: 48, sway: -40, fallTo: 540, rot: -44, delay: 2.05, dur: 1.95 },
  { src: img121, startX: -30, startY: -100, size: 42, sway: -28, fallTo: 590, rot: 60, delay: 2.2, dur: 2.0 },
];

export function LilyTransition({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDone, TOTAL);
    return () => clearTimeout(timer);
  }, [onDone]);

  const fadeOutStart = (TOTAL - FADE_OUT) / TOTAL;

  return (
    <motion.div
      className="absolute inset-0 z-50 overflow-hidden pointer-events-auto"
      style={{
        background: "linear-gradient(160deg, #ffe7d4 0%, #ffdbe7 55%, #ffd2e3 100%)",
        backdropFilter: "blur(3px)",
        WebkitBackdropFilter: "blur(3px)",
      }}
      // Start fully opaque so the overlay covers the destination screen
      // immediately (no flash of Insights first), then fade out at the end.
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{
        duration: TOTAL / 1000,
        times: [0, fadeOutStart, 1],
        ease: "easeInOut",
      }}
    >
      {/* ---- Phase 1: warm submission glow, breathing in from the centre ---- */}
      <motion.div
        className="absolute inset-[-10%] pointer-events-none"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: [0, 0.9, 0.9, 0.4], scale: [0.9, 1, 1.04, 1.04] }}
        transition={{
          duration: TOTAL / 1000,
          times: [0, 0.16, 0.7, 1],
          ease: "easeInOut",
        }}
      >
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 424 954">
          <g filter="url(#lt-blur)">
            <ellipse cx="212" cy="477" fill="url(#lt-grad)" fillOpacity="0.22" rx="186" ry="452" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="954" id="lt-blur" width="424" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1" stdDeviation="26" />
            </filter>
            <radialGradient cx="0" cy="0" gradientTransform="translate(212 477) rotate(90) scale(452 186)" gradientUnits="userSpaceOnUse" id="lt-grad" r="1">
              <stop offset="0.45" stopColor="#FFB8CF" stopOpacity="0.9" />
              <stop offset="1" stopColor="#FFD9C2" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </motion.div>

      {/* ---- Phase 2: bloom — cluster unfurls outward from the centre ---- */}
      {/* whole cluster breathes gently once bloomed (organic, never static) */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ scale: [1, 1.025, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
      >
        {BLOOM.map((b, i) => (
          <motion.div
            key={`bloom-${i}`}
            className="absolute"
            style={{
              left: b.x,
              top: b.y,
              width: b.size,
              height: b.size,
              marginLeft: -b.size / 2,
              marginTop: -b.size / 2,
              transformOrigin: "50% 50%",
            }}
            initial={{ scale: 0.2, opacity: 0, rotate: b.rot * 0.5 }}
            animate={{ scale: 1, opacity: 1, rotate: b.rot }}
            transition={{
              duration: 1.4,
              delay: 0.2 + b.delay,
              ease: [0.22, 0.61, 0.27, 1], // soft ease-in-out, organic settle
            }}
          >
            <img
              src={b.src}
              alt=""
              className="w-full h-full object-contain"
              style={{ display: "block", transform: b.flip ? "scaleY(-1)" : undefined }}
              draggable={false}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* ---- Phase 3: falling petals — drift down with wind-like sway ---- */}
      <div className="absolute inset-0 pointer-events-none">
        {FALL.map((p, i) => (
          <motion.div
            key={`fall-${i}`}
            className="absolute"
            style={{
              left: cx + p.startX,
              top: cy + p.startY,
              width: p.size,
              height: p.size,
              marginLeft: -p.size / 2,
              marginTop: -p.size / 2,
            }}
            initial={{ y: 0, x: 0, opacity: 0, rotate: 0 }}
            animate={{
              y: [0, p.fallTo * 0.5, p.fallTo],
              x: [0, p.sway, -p.sway * 0.5, p.sway * 0.4],
              opacity: [0, 0.85, 0.7, 0],
              rotate: [0, p.rot * 0.6, p.rot],
            }}
            transition={{
              duration: p.dur,
              delay: p.delay,
              ease: "easeInOut",
              times: [0, 0.5, 1],
            }}
          >
            <img
              src={p.src}
              alt=""
              className="w-full h-full object-contain"
              style={{ display: "block" }}
              draggable={false}
            />
          </motion.div>
        ))}
      </div>

      {/* ---- micro-text: "Your state has been updated" ---- */}
      <motion.div
        className="absolute left-0 right-0 text-center pointer-events-none"
        style={{ top: cy + 250 }}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: [0, 1, 1, 0], y: [8, 0, 0, 0] }}
        transition={{
          duration: TOTAL / 1000,
          times: [0, 0.5, fadeOutStart, 1],
          ease: "easeInOut",
        }}
      >
        <p
          className="text-[15px] tracking-[0.4px]"
          style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: "#7a5563" }}
        >
          Your state has been updated
        </p>
      </motion.div>
    </motion.div>
  );
}
