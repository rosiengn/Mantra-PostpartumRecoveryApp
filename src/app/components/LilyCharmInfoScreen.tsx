import { motion } from "motion/react";
import type { ScreenProps } from "./screens";
import charmImg from "../../imports/Frame188-2/b981e84a14ee43f299a41cfe5c249e805c2bf346.png";
import { CrayonIcon } from "./CrayonIcon";
import type { CrayonIconName } from "./CrayonIcon";

/* ─── Content ─────────────────────────────────────────────────────────────── */

const SECTIONS: { icon: CrayonIconName; title: string; body: string; accent: string }[] = [
  {
    icon: "flower",
    title: "It senses gently",
    body: "The charm quietly tracks patterns like sleep, heart rhythm, and rest in the background — no interaction needed.",
    accent: "#ffa8ca",
  },
  {
    icon: "breath",
    title: "It syncs with Mantra",
    body: "It sends signals to the app, where your body data is translated into gentle emotional insights.",
    accent: "#8aa6d8",
  },
  {
    icon: "leaf",
    title: "It responds softly",
    body: "Instead of notifications, it uses gentle pulses — a reminder if you haven't checked in, soft calm in rest mode, and warmth after a check-in.",
    accent: "#7cc0a0",
  },
];

/* ─── Pulsing glow behind charm ───────────────────────────────────────────── */

function CharmGlow() {
  return (
    <>
      {/* Outer slow pulse */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 170,
          height: 170,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(142,196,122,0.22) 0%, rgba(255,168,202,0.18) 45%, transparent 68%)",
        }}
        animate={{ scale: [0.92, 1.15, 0.92], opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Inner crisp ring */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 108,
          height: 108,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          border: "1.5px solid rgba(142,196,122,0.45)",
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.7, 0.2, 0.7] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />
    </>
  );
}

/* ─── Explanation card ────────────────────────────────────────────────────── */

function SectionCard({
  icon,
  title,
  body,
  accent,
  delay,
}: {
  icon: CrayonIconName;
  title: string;
  body: string;
  accent: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className="flex gap-3 rounded-[18px] p-4"
      style={{
        background: "rgba(240,248,228,0.72)",
        borderWidth: "1.5px 1.5px 1.5px 3px",
        borderStyle: "solid",
        borderColor: `${accent}38 ${accent}38 ${accent}38 ${accent}`,
        boxShadow: "0 2px 10px rgba(63,89,50,0.06)",
      }}
    >
      {/* Icon bubble */}
      <div
        className="flex items-center justify-center rounded-full flex-shrink-0 mt-0.5"
        style={{ width: 38, height: 38, background: `${accent}22` }}
      >
        <CrayonIcon name={icon} size={22} />
      </div>

      <div className="flex-1 min-w-0">
        <p
          className="text-[15px] mb-1"
          style={{
            fontFamily: "'Quicksand:Bold', sans-serif",
            color: "#274418",
          }}
        >
          {title}
        </p>
        <p
          className="text-[13px] leading-[19px]"
          style={{
            fontFamily: "'Quicksand:Regular', sans-serif",
            color: "#4a5e36",
          }}
        >
          {body}
        </p>
      </div>
    </motion.div>
  );
}

/* ─── Main screen ─────────────────────────────────────────────────────────── */

export function LilyCharmInfoScreen({ next }: ScreenProps) {
  return (
    <div className="relative size-full overflow-hidden flex flex-col">
      {/* Sage green base — matches charm pairing screen */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "#e2ecc9" }}
      />
      {/* Pink radial bloom */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 340,
          height: 340,
          top: 60,
          left: "50%",
          transform: "translateX(-50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,168,202,0.18) 0%, transparent 68%)",
        }}
      />

      {/* Scrollable body */}
      <div className="relative z-10 flex-1 overflow-y-auto">
        <div className="flex flex-col items-center px-6 pt-[86px] pb-6">

          {/* Eyebrow + title */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38 }}
            className="text-[12px] uppercase tracking-[1.4px] mb-2 text-center"
            style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#6b7a4a" }}
          >
            Your companion
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.06 }}
            className="text-[25px] leading-[30px] text-center mb-1"
            style={{ fontFamily: "'Quicksand:Bold', sans-serif", color: "#274418" }}
          >
            How your Lily Charm works
          </motion.h1>

          {/* Charm with glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
            className="relative flex items-center justify-center my-5"
            style={{ width: 160, height: 180 }}
          >
            <CharmGlow />

            {/* Floating charm */}
            <motion.img
              src={charmImg}
              alt="Lily charm"
              animate={{ y: [0, -9, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.3,
              }}
              style={{
                width: 104,
                height: 150,
                objectFit: "contain",
                position: "relative",
                zIndex: 10,
                filter:
                  "drop-shadow(0 6px 16px rgba(63,89,50,0.18)) drop-shadow(0 0 12px rgba(142,196,122,0.40)) drop-shadow(0 0 8px rgba(255,168,202,0.35))",
              }}
            />
          </motion.div>

          {/* 3 explanation cards */}
          <div className="flex flex-col gap-3 w-full">
            {SECTIONS.map((s, i) => (
              <SectionCard
                key={s.title}
                icon={s.icon}
                title={s.title}
                body={s.body}
                accent={s.accent}
                delay={0.22 + i * 0.11}
              />
            ))}
          </div>

          {/* Closing emotional line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-[14px] text-center leading-[22px] mt-6 mb-2 px-3"
            style={{
              fontFamily: "'Lato:Medium Italic', sans-serif",
              fontStyle: "italic",
              color: "#5a7040",
            }}
          >
            "It's not here to monitor you. It's here to stay with you."
          </motion.p>
        </div>
      </div>

      {/* Fixed bottom CTA — gradient fade over content */}
      <div
        className="relative z-10 flex-shrink-0 px-6 pt-5 pb-[52px]"
        style={{
          background:
            "linear-gradient(0deg, #daeabc 0%, #daeabc 60%, transparent 100%)",
        }}
      >
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.7 }}
          onClick={next}
          className="w-full h-[56px] rounded-[40px] text-[17px] active:scale-[0.97] transition-transform"
          style={{
            background: "#ff92bc",
            color: "#2d4422",
            fontFamily: "'Quicksand:Bold', sans-serif",
            boxShadow: "0 4px 20px rgba(255,140,175,0.40)",
          }}
        >
          Enter your space →
        </motion.button>
      </div>
    </div>
  );
}
