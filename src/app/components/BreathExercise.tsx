import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Check } from "lucide-react";

import { ImageWithFallback } from "./figma/ImageWithFallback";
import flower from "../../imports/SosBreathExercise/4fb9fe2cfa5ddf763e563554aab8fa1ddbf9b7a6.png";

/* 5-4-3-2-1 grounding rows (top → bottom) — wording unchanged */
const GROUNDING = [
  { n: 5, verb: "see" },
  { n: 4, verb: "touch" },
  { n: 3, verb: "hear" },
  { n: 2, verb: "smell" },
  { n: 1, verb: "taste" },
];

const BREATH_CYCLE = 8; // seconds for a full in/out

export function BreathExercise({
  onHome,
  onTalk,
  onBack,
}: {
  onHome: () => void;
  onTalk: () => void;
  onBack: () => void;
}) {
  // "Breathe in" / "Breathe out" label synced to the flower's expansion
  const [phase, setPhase] = useState<"in" | "out">("in");
  useEffect(() => {
    setPhase("in");
    const id = setInterval(
      () => setPhase((p) => (p === "in" ? "out" : "in")),
      (BREATH_CYCLE / 2) * 1000,
    );
    return () => clearInterval(id);
  }, []);

  // progressive grounding completion
  const [done, setDone] = useState<Set<number>>(new Set());
  const complete = (n: number) =>
    setDone((prev) => {
      if (prev.has(n)) return prev;
      const next = new Set(prev);
      next.add(n);
      return next;
    });
  const allDone = done.size === GROUNDING.length;

  // flower opens a little more as the user grounds, and blooms when complete
  const flowerScaleBase = 0.92 + (done.size / GROUNDING.length) * 0.12;

  return (
    <motion.div
      className="absolute inset-0 z-[60] overflow-y-auto overflow-x-hidden"
      style={{ background: "#fff5eb" }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
    >
      {/* ambient warm radial glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-[60px] h-[760px] w-[460px] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,136,169,0.22), rgba(255,136,169,0) 72%)",
          filter: "blur(40px)",
        }}
      />

      {/* back */}
      <button
        onClick={onBack}
        aria-label="Back"
        className="absolute left-4 top-12 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-[#3f5932] shadow-sm active:scale-95"
      >
        <ArrowLeft size={20} />
      </button>

      <div className="relative flex min-h-full flex-col items-center px-4 pb-10 pt-16">
        {/* eyebrow */}
        <p
          className="text-[13px] tracking-[0.6px] text-[#9a8f80]"
          style={{ fontFamily: "'Inter:Regular', sans-serif" }}
        >
          5-4-3-2-1 GROUNDING
        </p>

        {/* PRIMARY FOCAL POINT — the breathing flower */}
        <div className="relative mt-4 flex h-[180px] w-[180px] items-center justify-center">
          <motion.div
            className="absolute rounded-full"
            style={{ background: "rgba(255,136,169,0.16)" }}
            animate={{ scale: phase === "in" ? 1.18 : 0.72 }}
            transition={{ duration: BREATH_CYCLE / 2, ease: "easeInOut" }}
          >
            <div className="h-[180px] w-[180px]" />
          </motion.div>
          <motion.div
            className="relative"
            animate={{
              scale: (phase === "in" ? 1 : 0.72) * (allDone ? 1.12 : flowerScaleBase),
              rotate: phase === "in" ? 0 : -6,
              filter: allDone ? "saturate(1.12) brightness(1.04)" : "saturate(1) brightness(1)",
            }}
            transition={{ duration: BREATH_CYCLE / 2, ease: "easeInOut" }}
          >
            <ImageWithFallback
              src={flower}
              alt="Breathing flower"
              className="h-[140px] w-[140px] object-contain"
            />
          </motion.div>
        </div>

        {/* breathe label + secondary supporting text */}
        <div className="mt-2 flex h-[24px] items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={phase}
              className="text-[16px] text-[#3f5932]"
              style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              {phase === "in" ? "Breathe in" : "Breathe out"}
            </motion.p>
          </AnimatePresence>
        </div>
        <p
          className="mt-1 text-center text-[13px] italic text-[#9a8f80]"
          style={{ fontFamily: "'Inter:Regular', sans-serif" }}
        >
          Start by breathing with the flower
        </p>

        {/* progress dots */}
        <div className="mt-5 flex items-center gap-2">
          {GROUNDING.map((g, i) => (
            <motion.span
              key={g.verb}
              className="h-[7px] rounded-full"
              animate={{
                width: i < done.size ? 22 : 7,
                backgroundColor: i < done.size ? "#3f5932" : "#d8d2c6",
              }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            />
          ))}
        </div>

        {/* grounding card — interactive focus area */}
        <div
          className="mt-5 w-full max-w-[370px] rounded-[16px] p-5"
          style={{
            backgroundImage:
              "linear-gradient(94.6752deg, rgb(218, 232, 213) 0.50947%, rgb(249, 243, 236) 124.06%)",
          }}
        >
          <p
            className="mb-3 text-[16px] text-black"
            style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
          >
            When you&rsquo;re ready, notice around you
          </p>
          <div className="flex flex-col gap-2">
            {GROUNDING.map((g) => {
              const isDone = done.has(g.n);
              return (
                <motion.button
                  key={g.verb}
                  onClick={() => complete(g.n)}
                  className="flex items-center gap-3 rounded-[12px] px-2 py-2 text-left"
                  animate={{
                    backgroundColor: isDone ? "rgba(63,89,50,0.10)" : "rgba(63,89,50,0)",
                    opacity: isDone ? 0.7 : 1,
                  }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#274418]">
                    <AnimatePresence mode="wait" initial={false}>
                      {isDone ? (
                        <motion.span
                          key="check"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.35, ease: "easeInOut" }}
                        >
                          <Check size={16} color="white" strokeWidth={3} />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="num"
                          exit={{ opacity: 0 }}
                          className="text-[16px] text-white"
                          style={{ fontFamily: "'Inter:Medium', sans-serif" }}
                        >
                          {g.n}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                  <p
                    className="text-[14px] text-black"
                    style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
                  >
                    {g.n === 1 ? "thing" : "things"} you can{" "}
                    <span className="text-[#ff5c9c]" style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}>
                      {g.verb}
                    </span>
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* completion state — calm confirmation + revealed actions */}
        <div className="mt-auto w-full max-w-[370px] pt-6">
          <AnimatePresence mode="wait">
            {allDone ? (
              <motion.div
                key="complete"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                <p
                  className="mb-4 text-center text-[18px] text-[#3f5932]"
                  style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}
                >
                  You&rsquo;re safe in this moment.
                </p>
                <button
                  onClick={onHome}
                  className="h-[48px] w-full rounded-[40px] border border-[#ccc] bg-[#3f5932] text-[16px] text-white active:scale-[0.98]"
                  style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}
                >
                  I feel better. Go home
                </button>
                <button
                  onClick={onTalk}
                  className="mt-3 h-[48px] w-full rounded-[40px] border border-[#ccc] bg-white text-[16px] text-black active:scale-[0.98]"
                  style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}
                >
                  I still need support
                </button>
              </motion.div>
            ) : (
              <motion.p
                key="hint"
                className="text-center text-[13px] text-[#9a8f80]"
                style={{ fontFamily: "'Inter:Regular', sans-serif" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              >
                Tap each one as you notice it — there&rsquo;s no rush.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
