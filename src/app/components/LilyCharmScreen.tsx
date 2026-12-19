import { useState } from "react";
import { motion, AnimatePresence as AP } from "motion/react";
import type { ScreenProps } from "./screens";
import charmImg from "figma:asset/f7ddb6bad6ef5ceaed263f4ecc44a1ba5976783f.png";

type CharmStep = "idle" | "scanning" | "found" | "connecting" | "connected";

/* ─── Soft background ─────────────────────────────────────────────────────── */

function CharmBg() {
  return (
    <>
      {/* Warm cream-to-blush gradient base */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(160deg, #fdf6f0 0%, #fff0f5 55%, #fde7ee 100%)",
        }}
      />
      {/* Soft centred blush radial bloom */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 360,
          height: 360,
          top: 160,
          left: "50%",
          transform: "translateX(-50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,168,202,0.20) 0%, transparent 70%)",
        }}
      />
      {/* Subtle noise texture overlay */}
      <svg
        className="absolute inset-0 size-full pointer-events-none opacity-[0.03]"
        aria-hidden
      >
        <filter id="noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
    </>
  );
}

/* ─── Ripple rings (scanning / connecting) ────────────────────────────────── */

function CharmRings({ phase }: { phase: "scanning" | "found" | "connecting" }) {
  const color =
    phase === "connecting" ? "rgba(255,168,202,0.75)" : "rgba(220,140,165,0.55)";
  const speed = phase === "connecting" ? 1.4 : 2.6;

  return (
    <>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 130 + i * 60,
            height: 130 + i * 60,
            border: `1.5px solid ${color}`,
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
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: 240,
        height: 240,
        border: "2px solid rgba(255,168,202,0.55)",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        boxShadow: "0 0 32px 8px rgba(255,168,202,0.18)",
      }}
      initial={{ scale: 0.75, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 0.8, 0.36, 1] }}
    />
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
            style={{ fontFamily: "'Quicksand:Regular', sans-serif", color: "#c0899a" }}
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
            style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: "#9a5a70" }}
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
              style={{ fontFamily: "'Quicksand:Bold', sans-serif", color: "#9a5a70" }}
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
              style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: "#9a5a70" }}
            >
              Connecting
            </p>
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="block w-[6px] h-[6px] rounded-full"
                style={{ background: "#ffa8ca" }}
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
              style={{ background: "#ffa8ca" }}
            >
              <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                <path d="M1 4.5L4 7.5L10 1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.span>
            <p
              className="text-[15px]"
              style={{ fontFamily: "'Quicksand:Bold', sans-serif", color: "#7a3a52" }}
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

export function LilyCharmScreen({ goHome }: ScreenProps) {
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
            color: "#c4899a",
          }}
        >
          Your Luma companion
        </p>
        <h1
          className="text-[27px] leading-[32px]"
          style={{ fontFamily: "'Quicksand:Bold', sans-serif", color: "#3a2228" }}
        >
          Connect your lily charm
        </h1>
        <p
          className="mt-2 text-[14px] leading-[20px]"
          style={{
            fontFamily: "'Quicksand:Regular', sans-serif",
            color: "#7a5060",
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
                ? "drop-shadow(0 0 20px rgba(255,168,202,0.65)) drop-shadow(0 6px 18px rgba(180,80,110,0.28))"
                : isActive
                  ? "drop-shadow(0 0 10px rgba(255,168,202,0.40)) drop-shadow(0 8px 18px rgba(180,80,110,0.22))"
                  : "drop-shadow(0 10px 22px rgba(180,80,110,0.20))",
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
                    background: "#ffa8ca",
                    color: "#3a2228",
                    fontFamily: "'Quicksand:Bold', sans-serif",
                    boxShadow: "0 4px 20px rgba(255,168,202,0.45)",
                  }}
                >
                  Find my charm
                </button>
              )}
              <button
                onClick={goHome}
                className="text-[14px] py-2 active:opacity-60 transition-opacity"
                style={{
                  color: "#c0899a",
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
                  background: "rgba(255,240,245,0.65)",
                  border: "1px solid rgba(255,168,202,0.28)",
                }}
              >
                <p
                  className="text-[14px] leading-[21px]"
                  style={{
                    fontFamily: "'Quicksand:Regular', sans-serif",
                    color: "#7a5060",
                  }}
                >
                  It will gently support you throughout your day.
                </p>
                <p
                  className="text-[13px] leading-[19px] mt-1"
                  style={{
                    fontFamily: "'Lato:Medium Italic', sans-serif",
                    color: "#b07a8a",
                    fontStyle: "italic",
                  }}
                >
                  You don't need to do anything else. It will quietly stay with you.
                </p>
              </div>

              <button
                onClick={goHome}
                className="w-full h-[56px] rounded-[40px] text-[17px] active:scale-[0.97] transition-transform"
                style={{
                  background: "#ffa8ca",
                  color: "#3a2228",
                  fontFamily: "'Quicksand:Bold', sans-serif",
                  boxShadow: "0 4px 20px rgba(255,168,202,0.40)",
                }}
              >
                Enter your space →
              </button>
            </motion.div>
          )}
        </AP>
      </div>
    </div>
  );
}
