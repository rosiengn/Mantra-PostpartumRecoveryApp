import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { type Role, OBSERVATION_QUESTIONS, ROLE_SUGGESTIONS, roleMeta } from "../lib/roles";
import { CrayonIcon } from "./CrayonIcon";

const BG = "#FFFBF3";
const PINK = "#FF9DBE";
const GREEN = "#4F7A3B";

/**
 * Condensed observation-based flow for non-mother roles.
 *
 * Partner → 2 questions: how she seems + what she needs
 * Parent  → 1 question: optional wellbeing update
 * Friend  → 1 question: do you want help checking in?
 *
 * After answering, shows a tailored action card with role-specific
 * outreach/support suggestions. No body map, no vitals, no journal.
 */
export function ObservationFlow({
  role,
  subjectName,
  onDone,
}: {
  role: Exclude<Role, "mother">;
  subjectName: string;
  onDone: () => void;
}) {
  const questions = OBSERVATION_QUESTIONS[role];
  const suggestions = ROLE_SUGGESTIONS[role];
  const rm = roleMeta(role);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const q = questions[step];
  const isFinalQ = step === questions.length - 1;
  const totalSteps = questions.length;

  const select = (v: string) => {
    const next = { ...answers, [q.id]: v };
    setAnswers(next);
    if (isFinalQ) {
      setDone(true);
    } else {
      setStep((s) => s + 1);
    }
  };

  if (done) {
    return (
      <motion.div
        className="absolute inset-0 z-[60] flex flex-col"
        style={{ background: BG }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
      >
        <div className="flex-1 overflow-y-auto px-6 pt-[64px] pb-6">
          <p className="text-[14px] uppercase tracking-[1px]" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#8A8F86" }}>
            You're showing up for {subjectName}
          </p>
          <h2 className="mt-2 text-[24px] leading-[28px] text-[#243A1E]" style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}>
            Here's how you can help today
          </h2>
          <p className="mt-2 text-[14px] leading-[20px] text-[#8A8F86]" style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}>
            Small actions add up. Choose one that feels right.
          </p>

          {/* suggestion grid */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            {suggestions.map((s, i) => (
              <motion.button
                key={s.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07, ease: "easeOut" }}
                className="flex flex-col items-center justify-center gap-1.5 rounded-[16px] p-4 active:scale-[0.97]"
                style={{ background: `${rm.accent}22`, border: `1.5px solid ${rm.accent}66` }}
              >
                <span className="text-[28px] leading-none">{s.icon}</span>
                <span className="text-[14px] text-center" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: GREEN }}>
                  {s.label}
                </span>
                {s.sub && (
                  <span className="text-[12px] text-center" style={{ fontFamily: "'Quicksand:Regular', sans-serif", color: "#8A8F86" }}>
                    {s.sub}
                  </span>
                )}
              </motion.button>
            ))}
          </div>

          {/* what you noticed card */}
          {Object.keys(answers).length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="mt-5 rounded-[16px] p-4"
              style={{ background: "rgba(255,255,255,0.55)", border: "1px solid rgba(119,133,56,0.2)" }}
            >
              <p className="text-[13px] uppercase tracking-[0.6px]" style={{ fontFamily: "'Quicksand:Bold', sans-serif", color: "#8A8F86" }}>
                What you noticed
              </p>
              {Object.entries(answers).map(([, v]) => (
                <p key={v} className="mt-1.5 text-[14px]" style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: "#2a3a0a" }}>
                  · {v}
                </p>
              ))}
              <p className="mt-2 text-[13px]" style={{ fontFamily: "'Quicksand:Regular', sans-serif", color: "#8A8F86" }}>
                Mantra will gently keep this in mind.
              </p>
            </motion.div>
          )}
        </div>

        <div className="px-6 pb-[40px] pt-2">
          <button
            onClick={onDone}
            className="h-[48px] w-full rounded-[40px] text-[16px] active:scale-[0.98]"
            style={{ background: PINK, color: GREEN, fontFamily: "'Quicksand:Bold', sans-serif" }}
          >
            Back to home
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="absolute inset-0 z-[60] flex flex-col"
      style={{ background: BG }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
    >
      {/* background glow */}
      <svg className="absolute inset-0 size-full pointer-events-none" fill="none" preserveAspectRatio="none" viewBox="0 0 402 874" aria-hidden>
        <defs>
          <radialGradient cx="0" cy="0" gradientTransform="translate(201 441.5) rotate(90) scale(441.5 201)" gradientUnits="userSpaceOnUse" id="ob-grad" r="1">
            <stop stopColor={rm.accent} stopOpacity="0.35" />
            <stop offset="1" stopColor={rm.accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="201" cy="441.5" fill="url(#ob-grad)" rx="201" ry="441.5" />
      </svg>

      {/* progress bar */}
      <div className="px-6 pt-[64px]">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[13px]" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#8A8F86" }}>
            {rm.emoji} {rm.label}
          </span>
        </div>
        <div className="flex gap-1.5 mt-3">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <motion.div
              key={i}
              className="h-[5px] flex-1 rounded-full"
              animate={{ backgroundColor: i <= step ? rm.accent : "rgba(119,133,56,0.2)" }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </div>

      {/* question */}
      <div className="flex-1 overflow-y-auto px-6 pt-8 pb-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <h2 className="text-[22px] leading-[28px] text-[#243A1E]" style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}>
              {q.question.replace("her", subjectName || "her")}
            </h2>
            <p className="mt-2 text-[14px] text-[#8A8F86]" style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}>
              {q.sub}
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              {q.options.map((o) => (
                <button
                  key={o.v}
                  onClick={() => select(o.v)}
                  className="flex items-center gap-3 rounded-[16px] border px-4 py-3.5 text-left active:scale-[0.98] transition-colors"
                  style={{ background: "rgba(255,255,255,0.45)", borderColor: "rgba(255,255,255,0.6)" }}
                >
                  <span className="text-[24px] leading-none shrink-0">{o.emoji}</span>
                  <span className="text-[16px]" style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: "#243A1E" }}>
                    {o.v}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="px-6 pb-[40px] pt-2">
        <button
          onClick={step === 0 ? onDone : () => setStep((s) => s - 1)}
          className="h-[48px] w-full rounded-[40px] border-[1.5px] text-[16px]"
          style={{ borderColor: "#355A2A", color: "#355A2A", background: "transparent", fontFamily: "'Quicksand:Bold', sans-serif" }}
        >
          {step === 0 ? "Cancel" : "Back"}
        </button>
      </div>
    </motion.div>
  );
}
