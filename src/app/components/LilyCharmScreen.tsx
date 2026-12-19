import { useState } from "react";
import { motion, AnimatePresence as AP } from "motion/react";
import type { ScreenProps } from "./screens";
import charmImg from "../../imports/Frame188-2/b981e84a14ee43f299a41cfe5c249e805c2bf346.png";

type CharmStep = "idle" | "scanning" | "found" | "connecting" | "connected";

/* ─── Background ──────────────────────────────────────────────────────────── */

function CharmBg() {
  return (
    <>
      {/* Sage green base — matches rest of onboarding */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "#e2ecc9" }}
      />
      {/* Pink radial bloom centred behind charm */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 420,
          height: 420,
          top: 120,
          left: "50%",
          transform: "translateX(-50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,168,202,0.22) 0%, transparent 68%)",
        }}
      />
      {/* Subtle green tint at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: 240,
          background:
            "linear-gradient(0deg, rgba(63,89,50,0.07) 0%, transparent 100%)",
        }}
      />
      {/* Noise grain */}
      <svg
        className="absolute inset-0 size-full pointer-events-none opacity-[0.03]"
        aria-hidden
      >
        <filter id="charm-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#charm-noise)" />
      </svg>
    </>
  );
}

/* ─── Ripple rings (scanning / connecting) ────────────────────────────────── */

function CharmRings({ phase }: { phase: "scanning" | "found" | "connecting" }) {
  const speed = phase === "connecting" ? 1.4 : 2.6;

  const ringColors = [
    phase === "connecting"
      ? "rgba(142,196,122,0.65)"
      : "rgba(63,89,50,0.30)",
    "rgba(255,168,202,0.55)",
    phase === "connecting"
      ? "rgba(255,168,202,0.75)"
      : "rgba(142,196,122,0.40)",
  ];

  return (
    <>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 130 + i * 60,
            height: 130 + i * 60,
            border: `1.5px solid ${ringColors[i]}`,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
          initial={{ opacity: 0 }}
          animate={{ scale: [0.88, 1.10, 0.88], opacity: [0.6, 0, 0.6] }}
          transition={{
            duration: speed,
            delay: i * 0.38,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </>
  );
}

/* ─── Connected glow ring ─────────────────────────────────────────────────── */

function ConnectedRing() {
  return (
    <>
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 248,
          height: 248,
          border: "2px solid rgba(142,196,122,0.28)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          boxShadow:
            "0 0 28px 6px rgba(142,196,122,0.08), 0 0 10px 2px rgba(255,168,202,0.07)",
        }}
        initial={{ scale: 0.75, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 0.8, 0.36, 1] }}
      />
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 196,
          height: 196,
          border: "1px solid rgba(255,168,202,0.35)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
        initial={{ scale: 0.75, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 0.8, 0.36, 1] }}
      />
    </>
  );
}

/* ─── State label strip ───────────────────────────────────────────────────── */

function StateLabel({ step }: { step: CharmStep }) {
  return (
    <div className="h-[44px] flex items-center justify-center">
      <AP mode="wait">
        {step === "idle" && (
          <motion.p
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-[14px] text-center"
            style={{ fontFamily: "'Quicksand:Regular', sans-serif", color: "#6b7a4a" }}
          >
            Hold your charm nearby to begin
          </motion.p>
        )}

        {step === "scanning" && (
          <motion.p
            key="scanning"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32 }}
            className="text-[15px] text-center"
            style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: "#3f5932" }}
          >
            Searching for your charm…
          </motion.p>
        )}

        {step === "found" && (
          <motion.div
            key="found"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="flex items-center gap-2"
          >
            <span style={{ fontSize: 16 }}>🌸</span>
            <p
              className="text-[15px]"
              style={{ fontFamily: "'Quicksand:Bold', sans-serif", color: "#3f5932" }}
            >
              Charm found nearby
            </p>
          </motion.div>
        )}

        {step === "connecting" && (
          <motion.div
            key="connecting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2"
          >
            <p
              className="text-[15px]"
              style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: "#3f5932" }}
            >
              Connecting
            </p>
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="block w-[6px] h-[6px] rounded-full"
                style={{ background: "#8ec47a" }}
                animate={{ opacity: [0.25, 1, 0.25] }}
                transition={{ duration: 1, delay: i * 0.22, repeat: Infinity }}
              />
            ))}
          </motion.div>
        )}

        {step === "connected" && (
          <motion.div
            key="connected"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42 }}
            className="flex items-center gap-2"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.1 }}
              className="flex items-center justify-center w-[22px] h-[22px] rounded-full flex-shrink-0"
              style={{ background: "#5a8a3f" }}
            >
              <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                <path d="M1 4.5L4 7.5L10 1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.span>
            <p
              className="text-[15px]"
              style={{ fontFamily: "'Quicksand:Bold', sans-serif", color: "#274418" }}
            >
              Your lily charm is now connected.
            </p>
          </motion.div>
        )}
      </AP>
    </div>
  );
}

/* ─── Main component ──────────────────────────────────────────────────────── */

export function LilyCharmScreen({ goHome, next }: ScreenProps) {
  const [step, setStep] = useState<CharmStep>("idle");

  const startPairing = () => {
    setStep("scanning");
    setTimeout(() => {
      setStep("found");
      setTimeout(() => {
        setStep("connecting");
        setTimeout(() => {
          setStep("connected");
        }, 1600);
      }, 1100);
    }, 2200);
  };

  const isConnected = step === "connected";
  const isActive = step !== "idle" && !isConnected;

  return (
    <div className="relative size-full overflow-hidden flex flex-col items-center">
      <CharmBg />

      {/* Header */}
      <div className="relative z-10 text-center px-6 pt-[88px]">
        <p
          className="text-[12px] uppercase tracking-[1.4px] mb-2"
          style={{
            fontFamily: "'Quicksand:SemiBold', sans-serif",
            color: "#6b7a4a",
          }}
        >
          Your MANTRA companion
        </p>
        <h1
          className="text-[27px] leading-[32px]"
          style={{ fontFamily: "'Quicksand:Bold', sans-serif", color: "#274418" }}
        >
          Connect your lily charm
        </h1>
        <p
          className="text-[14px] leading-[20px]"
          style={{
            fontFamily: "'Quicksand:Regular', sans-serif",
            color: "#3f5932",
            maxWidth: 272,
            margin: "8px auto 0",
          }}
        >
          Your charm will quietly stay with you, gently reflecting how you feel throughout your day.
        </p>
      </div>

      {/* Charm visual centrepiece */}
      <div
        className="relative z-10 flex items-center justify-center mt-7"
        style={{ width: 280, height: 280 }}
      >
        {/* Scanning ripple rings */}
        {isActive && <CharmRings phase={step as "scanning" | "found" | "connecting"} />}

        {/* Connected glow ring */}
        {isConnected && <ConnectedRing />}

        {/* Charm image — floating breath animation */}
        <motion.div
          animate={
            isConnected
              ? { y: [0, -7, 0], scale: [1, 1.035, 1] }
              : { y: [0, -10, 0] }
          }
          transition={{
            duration: isConnected ? 3.6 : 5.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative z-10"
          style={{ width: 152, height: 222 }}
        >
          <img
            src={charmImg}
            alt="Lily charm wearable"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              filter: isConnected
                ? "drop-shadow(0 0 18px rgba(142,196,122,0.55)) drop-shadow(0 0 10px rgba(255,168,202,0.45)) drop-shadow(0 8px 18px rgba(63,89,50,0.22))"
                : isActive
                  ? "drop-shadow(0 0 10px rgba(255,168,202,0.40)) drop-shadow(0 8px 18px rgba(63,89,50,0.18))"
                  : "drop-shadow(0 10px 22px rgba(63,89,50,0.18))",
              transition: "filter 0.9s ease",
            }}
          />
        </motion.div>
      </div>

      {/* State label */}
      <div className="relative z-10 mt-3 px-6 w-full flex justify-center">
        <StateLabel step={step} />
      </div>

      {/* Bottom action area */}
      <div className="relative z-10 mt-auto px-6 pb-[52px] w-full">
        <AP mode="wait">
          {!isConnected ? (
            <motion.div
              key="pre-connect"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.32 }}
              className="flex flex-col items-center gap-3"
            >
              {step === "idle" && (
                <button
                  onClick={startPairing}
                  className="w-full h-[56px] rounded-[40px] text-[17px] active:scale-[0.97] transition-transform"
                  style={{
                    background: "#ff92bc",
                    color: "#2d4422",
                    fontFamily: "'Quicksand:Bold', sans-serif",
                    boxShadow: "0 4px 20px rgba(255,140,175,0.42)",
                  }}
                >
                  Find my charm
                </button>
              )}
              <button
                onClick={goHome}
                className="text-[14px] py-2 active:opacity-60 transition-opacity"
                style={{
                  color: "#6b7a4a",
                  fontFamily: "'Quicksand:Regular', sans-serif",
                }}
              >
                Skip for now
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.44, ease: "easeOut" }}
              className="flex flex-col items-center gap-4"
            >
              {/* Emotional reinforcement copy */}
              <div
                className="rounded-[18px] px-5 py-4 w-full text-center"
                style={{
                  background: "rgba(220,237,195,0.65)",
                  border: "1.5px solid rgba(142,196,122,0.40)",
                  boxShadow: "0 2px 12px rgba(63,89,50,0.07)",
                }}
              >
                <p
                  className="text-[14px] leading-[21px]"
                  style={{
                    fontFamily: "'Quicksand:Regular', sans-serif",
                    color: "#3f5932",
                  }}
                >
                  It will gently support you throughout your day.
                </p>
                <p
                  className="text-[13px] leading-[19px] mt-1"
                  style={{
                    fontFamily: "'Lato:Medium Italic', sans-serif",
                    color: "#3f5932",
                    fontStyle: "italic",
                  }}
                >
                  You don't need to do anything else. It will quietly stay with you.
                </p>
              </div>

              <button
                onClick={next}
                className="w-full h-[56px] rounded-[40px] text-[17px] active:scale-[0.97] transition-transform"
                style={{
                  background: "#ff92bc",
                  color: "#2d4422",
                  fontFamily: "'Quicksand:Bold', sans-serif",
                  boxShadow: "0 4px 20px rgba(255,140,175,0.40)",
                }}
              >
                See how it works →
              </button>
            </motion.div>
          )}
        </AP>
      </div>
    </div>
  );
}
