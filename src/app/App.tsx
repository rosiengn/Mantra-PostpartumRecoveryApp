import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { PhoneFrame } from "./components/PhoneFrame";
import { HomeScreen } from "./components/HomeScreen";
import { PairingFlow } from "./components/PairingFlow";
import { LilyCharmScreen } from "./components/LilyCharmScreen";
import { LilyCharmInfoScreen } from "./components/LilyCharmInfoScreen";
import type { CheckInData } from "./lib/emotionalState";
import { localDay, usePersistentState } from "./lib/storage";
import {
  type ScreenProps,
  type UserData,
  SplashScreen,
  RoleSelectScreen,
  NameDateScreen,
  BirthTypeScreen,
  ContextScreen2,
  CornerScreen2,
  ReadyScreen2,
} from "./components/screens";

const defaultBirthDate = () => {
  const d = new Date();
  d.setDate(d.getDate() - 18);
  return localDay(d);
};

const defaultAppointmentDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  return localDay(d);
};

const FLOW: Array<(p: ScreenProps) => JSX.Element> = [
  SplashScreen,       // 0 — no progress bar
  RoleSelectScreen,   // 1 — no progress bar (intro role choice)
  NameDateScreen,     // 2 — bar: 1/6
  BirthTypeScreen,    // 3 — bar: 2/6
  ContextScreen2,     // 4 — bar: 3/6
  CornerScreen2,      // 5 — bar: 4/6
  LilyCharmScreen,    // 7 — no progress bar (companion pairing)
  LilyCharmInfoScreen,// 8 — no progress bar (how it works)
  ReadyScreen2,       // 9 — no progress bar
];

const TOTAL_STEPS = 4; // segments in the progress bar
const BAR_OFFSET = 2;  // first FLOW index that shows the bar (NameDateScreen)

/**
 * State-driven progress bar — always mounted outside AnimatePresence so it
 * stays still while screens slide in/out. Each segment animates its own
 * colour independently so transitions ripple left-to-right on advance and
 * right-to-left on back.
 *
 * Geometry matches Figma exactly: 6 × 56px pills, 6.375px gap, top 87px.
 */
function ProgressBar({ step }: { step: number }) {
  // Map the FLOW index to a 1-based bar step; only the 6 content steps show it
  const barStep = step - BAR_OFFSET + 1;
  if (barStep < 1 || barStep > TOTAL_STEPS) return null;

  return (
    <div
      className="absolute left-1/2 -translate-x-1/2 flex items-center pointer-events-none"
      style={{ top: 87, gap: 6.375, zIndex: 20 }}
      aria-label={`Step ${barStep} of ${TOTAL_STEPS}`}
      role="progressbar"
      aria-valuenow={barStep}
      aria-valuemin={1}
      aria-valuemax={TOTAL_STEPS}
    >
      {Array.from({ length: TOTAL_STEPS }, (_, i) => (
        <motion.div
          key={i}
          className="shrink-0 rounded-[6.375px]"
          style={{ width: 56, height: 6 }}
          animate={{ backgroundColor: i < barStep ? "#ff95b4" : "#c9c9c9" }}
          transition={{
            duration: 0.38,
            ease: "easeInOut",
            // stagger: filled segments light up left-to-right, dim right-to-left
            delay: i < barStep ? i * 0.04 : (TOTAL_STEPS - 1 - i) * 0.02,
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  // step, mode, user data and the latest check-in are saved on this device so
  // a reload keeps the session (see lib/storage.ts)
  const [step, setStep] = usePersistentState("step", 0); // 0..FLOW.length-1, then HOME
  const [dir, setDir] = useState(1);
  const [mode, setMode] = usePersistentState<"onboarding" | "pairing">("mode", "onboarding");
  const [data, setDataState] = usePersistentState<UserData>("user", () => ({
    name: "",
    birthDate: defaultBirthDate(),
    birthType: "",
    body: [],
    mind: [],
    context: [],
    role: "mother",
    appointmentDate: defaultAppointmentDate(),
    circleMembers: [],
  }));
  // latest daily check-in — feeds the unified emotional-state system
  const [checkIn, setCheckIn] = usePersistentState<CheckInData | null>("checkIn", null);

  const HOME = FLOW.length;

  const setData = (patch: Partial<UserData>) =>
    setDataState((d) => ({ ...d, ...patch }));

  const next = () => {
    // After RoleSelectScreen (step 1): branch to pairing flow for non-mother roles
    if (step === 1 && data.role !== "mother") {
      setDir(1);
      setMode("pairing");
      return;
    }
    setDir(1);
    setStep((s) => Math.min(s + 1, HOME));
  };

  const prev = () => {
    setDir(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  const goHome = () => {
    setDir(1);
    setStep(HOME);
  };

  // Return from pairing flow back to role select
  const returnToRoleSelect = () => {
    setDir(-1);
    setMode("onboarding");
    setStep(1);
  };

  const props: ScreenProps = useMemo(
    () => ({ data, setData, next, prev, goHome }),
    [data],
  );

  const Current = step < HOME ? FLOW[step] : null;

  return (
    <div className="size-full">
      <PhoneFrame>
        {/* Progress bar only shows during mother onboarding flow */}
        {mode === "onboarding" && <ProgressBar step={step} />}

        <AnimatePresence mode="popLayout" custom={dir}>
          {mode === "pairing" ? (
            /* ── Non-mother pairing flow ─────────────────────────────── */
            <motion.div
              key="pairing"
              className="absolute inset-0"
              custom={dir}
              initial={{ x: dir * 60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: dir * -60, opacity: 0 }}
              transition={{ duration: 0.32, ease: "easeInOut" }}
            >
              <PairingFlow
                data={data}
                setData={setData}
                goHome={goHome}
                onBack={returnToRoleSelect}
              />
            </motion.div>
          ) : (
            /* ── Mother onboarding + home ────────────────────────────── */
            <motion.div
              key={step}
              className="absolute inset-0"
              custom={dir}
              initial={{ x: dir * 60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: dir * -60, opacity: 0 }}
              transition={{ duration: 0.32, ease: "easeInOut" }}
            >
              {Current ? (
                <Current {...props} />
              ) : (
                <HomeScreen data={data} checkIn={checkIn} onCheckIn={setCheckIn} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </PhoneFrame>
    </div>
  );
}
