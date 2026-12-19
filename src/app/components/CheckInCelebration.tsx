import { useEffect } from "react";
import { motion } from "motion/react";

// ─── Deterministic pseudo-random generator ───────────────────────────────────
// Avoids hydration noise; same values every render.
const makeRnd = (seed: number) => {
  let s = seed;
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
};

// ─── Lotus SVG (3-petal, matches MiniLotus in InsightsScreen) ────────────────
function Lotus({ size = 22, color = "#ff6fa5", opacity = 1 }: { size?: number; color?: string; opacity?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden style={{ opacity }}>
      <g fill={color}>
        <path d="M12 4C14.3 9 14.3 15 12 21C9.7 15 9.7 9 12 4Z" />
        <path d="M12 21C8 17.4 5.6 12.8 5 7.8C9.6 9.3 11.5 14 12 21Z" />
        <path d="M12 21C16 17.4 18.4 12.8 19 7.8C14.4 9.3 12.5 14 12 21Z" />
      </g>
    </svg>
  );
}

// ─── Large lotus for the card centre ─────────────────────────────────────────
function CardLotus() {
  return (
    <svg width="88" height="88" viewBox="0 0 88 88" fill="none" aria-hidden>
      {/* outer ring of petals — blush */}
      {[0, 51.4, 102.9, 154.3, 205.7, 257.1, 308.6].map((angle, i) => (
        <g key={i} transform={`translate(44,44) rotate(${angle})`}>
          <ellipse cx="0" cy="-26" rx="7" ry="20" fill="#ffc1d6" opacity="0.85" />
        </g>
      ))}
      {/* inner petals — deeper pink */}
      {[25.7, 77.1, 128.6, 180, 231.4, 282.9, 334.3].map((angle, i) => (
        <g key={i} transform={`translate(44,44) rotate(${angle})`}>
          <ellipse cx="0" cy="-16" rx="5" ry="13" fill="#ff9dbe" opacity="0.9" />
        </g>
      ))}
      {/* centre */}
      <circle cx="44" cy="44" r="9" fill="#ffe8c6" />
      <circle cx="44" cy="44" r="5.5" fill="#ffd0a0" />
      {/* pollen dots */}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        return <circle key={i} cx={44 + Math.cos(rad) * 6.5} cy={44 + Math.sin(rad) * 6.5} r="1.4" fill="#e0984a" />;
      })}
    </svg>
  );
}

// ─── Particle configurations ─────────────────────────────────────────────────
const rnd = makeRnd(77);

type DotParticle  = { x: number; size: number; color: string; delay: number; dur: number; sway: number; rise: number };
type PetalParticle = { x: number; size: number; color: string; delay: number; dur: number; sway: number; rise: number; rot: number };

const COLORS = ["#ff9dbe", "#ffc1d6", "#4f7a3b", "#8aba5a", "#ffe8c6"];

const DOTS: DotParticle[] = Array.from({ length: 22 }, (_, i) => ({
  x: 20 + rnd() * 362,
  size: 5 + rnd() * 7,
  color: COLORS[i % COLORS.length],
  delay: rnd() * 2.5,
  dur: 2.8 + rnd() * 1.6,
  sway: (rnd() - 0.5) * 70,
  rise: 320 + rnd() * 220,
}));

const PETALS: PetalParticle[] = Array.from({ length: 14 }, (_, i) => ({
  x: 30 + rnd() * 342,
  size: 18 + rnd() * 18,
  color: i % 2 === 0 ? "#ff9dbe" : "#4f7a3b",
  delay: rnd() * 2.8,
  dur: 3.0 + rnd() * 1.8,
  sway: (rnd() - 0.5) * 80,
  rise: 300 + rnd() * 260,
  rot: (rnd() - 0.5) * 200,
}));

// ─── Main component ───────────────────────────────────────────────────────────
export function CheckInCelebration({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 7500);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="absolute inset-0 z-[60] flex items-center justify-center overflow-hidden"
      style={{
        background: "rgba(20, 36, 10, 0.55)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      onClick={onDone}
    >
      {/* ── rising dot confetti ── */}
      {DOTS.map((d, i) => (
        <motion.div
          key={`dot-${i}`}
          className="absolute rounded-full pointer-events-none"
          style={{ left: d.x, bottom: -16, width: d.size, height: d.size, background: d.color }}
          initial={{ y: 0, x: 0, opacity: 0 }}
          animate={{ y: -d.rise, x: [0, d.sway, -d.sway * 0.4, d.sway * 0.2], opacity: [0, 0.9, 0.75, 0] }}
          transition={{ duration: d.dur, delay: d.delay, ease: "easeOut", times: [0, 0.15, 0.7, 1] }}
        />
      ))}

      {/* ── rising lotus petals ── */}
      {PETALS.map((p, i) => (
        <motion.div
          key={`petal-${i}`}
          className="absolute pointer-events-none"
          style={{ left: p.x, bottom: -p.size }}
          initial={{ y: 0, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: -p.rise,
            x: [0, p.sway, -p.sway * 0.3],
            opacity: [0, 0.95, 0.8, 0],
            rotate: p.rot,
          }}
          transition={{ duration: p.dur, delay: p.delay, ease: "easeOut", times: [0, 0.12, 0.75, 1] }}
        >
          <Lotus size={p.size} color={p.color} />
        </motion.div>
      ))}

      {/* ── soft radial glow behind the card ── */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          width: 340,
          height: 340,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,168,202,0.22) 0%, transparent 70%)",
        }}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: [1, 1.08, 1], opacity: [0, 1, 0.85] }}
        transition={{ duration: 2.5, delay: 0.3, ease: "easeInOut", times: [0, 0.4, 1] }}
      />

      {/* ── centre card ── */}
      <motion.div
        className="relative mx-6 rounded-[28px] overflow-hidden w-full"
        style={{
          maxWidth: 340,
          background: "linear-gradient(148deg, #fffbf3 0%, #fff5f8 100%)",
          boxShadow: "0 28px 64px rgba(20,36,10,0.38), 0 6px 20px rgba(255,168,202,0.28)",
        }}
        initial={{ scale: 0.78, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.88, opacity: 0, y: 12 }}
        transition={{ duration: 0.55, delay: 0.25, ease: [0.34, 1.42, 0.64, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* rainbow stripe */}
        <div
          className="h-[3px] w-full"
          style={{ background: "linear-gradient(90deg, #ffa8ca 0%, #8aba5a 50%, #ffa8ca 100%)" }}
        />

        <div className="px-7 pt-6 pb-7 flex flex-col items-center text-center">

          {/* large lotus bloom */}
          <motion.div
            initial={{ scale: 0, rotate: -20, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.4, ease: [0.34, 1.5, 0.64, 1] }}
            className="mb-4"
          >
            <CardLotus />
          </motion.div>

          {/* heading */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.58 }}
            style={{ fontFamily: "'Quicksand:Bold',sans-serif", fontSize: 28, lineHeight: "32px", color: "#2a3a0a" }}
          >
            Seven check-ins.
          </motion.p>

          {/* body */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.7 }}
            className="mt-3 text-[15px] leading-[22px]"
            style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#3f5932" }}
          >
            You made time for yourself every day this week. These moments are yours.
          </motion.p>

          {/* insights note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.84 }}
            className="mt-2 text-[13px]"
            style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#8a9a6e" }}
          >
            Your weekly snapshot is ready in Insights.
          </motion.p>

          {/* seven lotus icons — one per day, bloom in one by one */}
          <motion.div
            className="flex justify-center gap-2 mt-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.9 }}
          >
            {Array.from({ length: 7 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.32, delay: 0.95 + i * 0.07, ease: [0.34, 1.6, 0.64, 1] }}
              >
                <Lotus size={20} color="#ff6fa5" />
              </motion.div>
            ))}
          </motion.div>

          {/* divider */}
          <motion.div
            className="w-full h-px mt-5"
            style={{ background: "rgba(119,133,56,0.15)" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 1.05 }}
          />

          {/* disclaimer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 1.1 }}
            className="mt-3 text-[11px] leading-[16px]"
            style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#aab88a" }}
          >
            Recovery isn't measured in streaks. Every check-in is complete on its own.
          </motion.p>

          {/* continue button */}
          <motion.button
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 1.18 }}
            onClick={onDone}
            className="mt-4 w-full h-[46px] rounded-[40px] text-[15px] active:scale-[0.97] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff9dbe] focus-visible:ring-offset-2"
            style={{
              background: "linear-gradient(120deg, #ffa8ca 0%, #ff7daa 100%)",
              color: "#fff",
              fontFamily: "'Quicksand:Bold',sans-serif",
            }}
          >
            Continue
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
