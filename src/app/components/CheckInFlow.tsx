import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Heart, Activity, Leaf, AlertCircle, PhoneCall, ShieldAlert } from "lucide-react";

import { ImageWithFallback } from "./figma/ImageWithFallback";
import bodyMap from "../../imports/DailyCheckin1-1/eee64d3a637e7b53bfb2b433f0377c4de2efae1b.png";
import lilyBud from "../../imports/image-1.png";
import lilyOpen from "../../imports/image-2.png";
import lilyDroop from "../../imports/image-3.png";
import lilyFull from "../../imports/image-4.png";
import weatherPaths from "../../imports/DailyCheckin1-6/svg-0q6kl5a29r";
import { EmotionSpiderChart } from "./EmotionSpiderChart";
import { CrayonIcon } from "./CrayonIcon";
import type { CheckInData } from "../lib/emotionalState";

/* ---- design tokens matched to the onboarding + home screens ---- */
const BG = "#e2ecc9";
const PINK = "#ffa8ca";
const GREEN = "#3f5932";

/* soft pastel emotional-state gradients shared with the Home screen palette */
const GRAD_BLUSH = "linear-gradient(135deg, rgba(255,168,202,0.24) 0%, #fffaf4 100%)";
const GRAD_LAVENDER = "linear-gradient(135deg, #f3ecff 0%, #f9f2f1 100%)";
const GRAD_CREAM = "linear-gradient(135deg, #eef6e4 0%, #fffaf4 100%)";

const clamp = (n: number) => Math.max(0, Math.min(1, n));

/* step 1 — "if today was weather…" (single select, ordered worst → best) */
const WEATHER = [
  { v: "Stormy",       desc: "Heavy, overwhelming, hard to see through", score: 0.05, icon: "rain"   as const },
  { v: "Cloudy",       desc: "Low, flat, a bit grey inside",             score: 0.3,  icon: "cloudy" as const },
  { v: "Mixed",        desc: "Up and down. Moments of both",             score: 0.5,  icon: "fog"    as const },
  { v: "Partly sunny", desc: "Okay, with some brighter patches",         score: 0.72, icon: "sun"    as const },
  { v: "Clear",        desc: "Light, calm, feeling like myself",         score: 0.95, icon: "sun"    as const },
] as const;
const WEATHER_SCORE: Record<string, number> = Object.fromEntries(WEATHER.map((w) => [w.v, w.score]));

const BODY_ZONES = [
  { v: "Head", top: "8%", left: "50%" },
  { v: "Chest", top: "27%", left: "50%" },
  { v: "Belly", top: "40%", left: "50%" },
  { v: "Pelvis", top: "50%", left: "50%" },
  { v: "Left arm", top: "52%", left: "31%" },
  { v: "Right arm", top: "52%", left: "69%" },
  { v: "Legs", top: "72%", left: "50%" },
];
const CONCERNS = ["Fever", "Severe headache", "Dizziness", "Incision discomfort", "Breast pain", "Bleeding"];

/**
 * Concerns that open the "may need medical attention" screen. These can be
 * postpartum warning signs. This list is a cautious placeholder and should be
 * reviewed by a clinician before real users rely on it.
 */
const URGENT_CONCERNS = ["Severe headache", "Fever", "Bleeding", "Dizziness"];

/** "a", "a and b", "a, b and c" in lower case */
function listWords(items: string[]) {
  const w = items.map((x) => x.toLowerCase());
  if (w.length <= 1) return w.join("");
  return `${w.slice(0, -1).join(", ")} and ${w[w.length - 1]}`;
}
const SLEEP = ["Less than 3", "3-5", "5-7", "More than 7"];
const MEALS = ["0-1", "2", "3+"];
const VITAMINS = ["Yes", "Not yet"];

const SLEEP_SCORE: Record<string, number> = { "Less than 3": 0.15, "3-5": 0.4, "5-7": 0.7, "More than 7": 0.9 };
const MEAL_SCORE: Record<string, number> = { "0-1": 0.2, "2": 0.6, "3+": 0.9 };

/* mood → reflection copy for the final screen */
type Mood = "bright" | "balanced" | "tired" | "stressed" | "overwhelmed";
const REFLECTION_TITLE: Record<Mood, string> = {
  bright: "A bright day. Let yourself feel it.",
  balanced: "A mixed day. And that's more than okay.",
  tired: "A slower day. Rest is part of healing.",
  stressed: "A tender day. Be gentle with yourself.",
  overwhelmed: "A heavy day. And you still showed up.",
};
const REFLECTION_BODY: Record<Mood, string> = {
  bright: "Something lifted today. Notice it, and let it stay a little longer.",
  balanced:
    "You're carrying a lot, and your body is still healing. That's your reality and it's valid. Reaching for support takes courage — you're already doing it.",
  tired: "Your body is asking for rest. Listening to it is its own kind of strength.",
  stressed: "You've been holding so much, so tenderly. Let today be a little softer.",
  overwhelmed: "Even on the heavy days, you keep showing up. That matters more than you know.",
};
const ONE_THING: Record<Mood, { title: string; sub: string }> = {
  bright: { title: "Savour one good moment today.", sub: "Let yourself feel it fully." },
  balanced: { title: "Put one hand on your chest, one on your belly.", sub: "Three slow breaths. That's enough." },
  tired: { title: "Lie down for ten quiet minutes.", sub: "Rest is not giving up." },
  stressed: { title: "Step away from one task.", sub: "It can wait. You matter more." },
  overwhelmed: { title: "Put one hand on your chest, one on your belly.", sub: "Three slow breaths. That's enough." },
};

/* mood → which lily image to show and how open it blooms on the reflection screen */
const LILY_BY_MOOD: Record<Mood, { img: string; bloom: number }> = {
  bright: { img: lilyFull, bloom: 1 },
  balanced: { img: lilyOpen, bloom: 0.72 },
  tired: { img: lilyBud, bloom: 0.46 },
  stressed: { img: lilyBud, bloom: 0.46 },
  overwhelmed: { img: lilyDroop, bloom: 0.26 },
};

/* ---------------------------------------------------------- small building blocks */

/** exact Figma weather glyphs (from DailyCheckin1-6) keyed by option value */
function WeatherIcon({ kind }: { kind: string }) {
  const common = { className: "block size-full", fill: "none" as const, preserveAspectRatio: "none" as const, viewBox: "0 0 40 40" };
  if (kind === "Stormy") {
    return (
      <svg {...common}>
        <path d={weatherPaths.p18c67900} fill="#FECA18" />
        <path d={weatherPaths.pf2bcb00} fill="#FDB900" />
        <path d={weatherPaths.p21fcfb00} fill="#FFE36A" />
        <path d={weatherPaths.p21d2ef00} fill="#E4EAEE" />
        <path d={weatherPaths.pf3e6a80} fill="#C7D3D6" />
        <path d={weatherPaths.p3b88db80} fill="#52C0EE" />
        <path d={weatherPaths.p2b2c080} fill="#B2E6FE" />
      </svg>
    );
  }
  if (kind === "Cloudy") {
    return (
      <svg {...common}>
        <path d={weatherPaths.p19689400} fill="#E4EAEE" />
        <path d={weatherPaths.p24cc1480} fill="#BACDD2" />
      </svg>
    );
  }
  if (kind === "Mixed") {
    return (
      <svg {...common}>
        <path d={weatherPaths.p3527b300} fill="#FCC11A" />
        <path d={weatherPaths.p3c926f00} fill="#FEE269" />
        <path d={weatherPaths.p10550800} fill="#FFA722" />
        <path d={weatherPaths.p169ca780} fill="#E2EBEE" />
        <path d={weatherPaths.p4510700} fill="#B9CED3" />
      </svg>
    );
  }
  if (kind === "Partly sunny") {
    return (
      <svg {...common}>
        <path d={weatherPaths.p19a10400} fill="#FCC11A" />
        <path d={weatherPaths.p29fedb80} fill="#FEE269" />
        <path d={weatherPaths.p2305c500} fill="#FFA722" />
        <path d={weatherPaths.p3f23b500} fill="#E2EBEE" />
        <path d={weatherPaths.p166ebb00} fill="#B9CED3" />
      </svg>
    );
  }
  // Clear
  return (
    <svg {...common}>
      <path d={weatherPaths.p12c1000} fill="#FCC11A" />
      <path d={weatherPaths.p13f0f5e0} fill="#FEE269" />
      <path d={weatherPaths.p2e256900} fill="#FFA722" />
    </svg>
  );
}

/* ---------------------------------------------------------- small building blocks */

/** frosted-glass rounded card used to group a question + its options (steps 3 & 4) */
function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div
      className="rounded-[16px] border px-4 pt-3 pb-2 backdrop-blur-md"
      style={{ background: "rgba(255,255,255,0.35)", borderColor: "rgba(255,255,255,0.5)" }}
    >
      <p className="mb-1 text-[14px] leading-[26px]" style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: "#1f1f1f" }}>
        {title}
      </p>
      {children}
    </div>
  );
}

/** radio / checkbox option row */
function OptionRow({
  label,
  selected,
  onClick,
  shape = "circle",
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
  shape?: "circle" | "square";
}) {
  return (
    <button onClick={onClick} className="flex w-full items-center gap-3 py-[7px]">
      <span
        className={`flex h-5 w-5 flex-none items-center justify-center ${shape === "square" ? "rounded-[4px]" : "rounded-full"}`}
        style={{ background: selected ? GREEN : "#fff", border: selected ? "none" : "1px solid #5b5b5b" }}
      >
        {selected && <Check size={12} strokeWidth={3} color="#fff" />}
      </span>
      <span className="text-[13px]" style={{ fontFamily: "'Quicksand:Regular', sans-serif", color: "#1f1f1f" }}>
        {label}
      </span>
    </button>
  );
}

export function CheckInFlow({
  weeks,
  onComplete,
  onCancel,
}: {
  weeks: number;
  onComplete: (c: CheckInData, emotions: string[], dest: "insights" | "home") => void;
  onCancel: () => void;
}) {
  const [step, setStep] = useState(0);

  // selections
  const [weather, setWeather] = useState<string | null>(null);
  const [emotions, setEmotions] = useState<Set<string>>(new Set());
  const [bodyAreas, setBodyAreas] = useState<Set<string>>(new Set());
  const [concerns, setConcerns] = useState<Set<string>>(new Set());
  const [water, setWater] = useState(0);
  const [sleep, setSleep] = useState<string | null>(null);
  const [meals, setMeals] = useState<string | null>(null);
  const [vitamins, setVitamins] = useState<string | null>(null);
  const [journal, setJournal] = useState("");
  const [supported, setSupported] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<string | null>(null);

  // computed reading, frozen when the user reaches the reflection screen
  const [result, setResult] = useState<{ data: CheckInData; mood: Mood } | null>(null);

  // urgent-care escalation — triggered when any URGENT_CONCERNS item is selected at step 2
  const [showUrgent, setShowUrgent] = useState(false);
  const [urgentAction, setUrgentAction] = useState<null | "provider" | "urgent">(null);
  // the urgent set the user has already seen the screen for, so "Return to
  // check-in" then Next continues instead of reopening the same screen
  const [urgentSeenFor, setUrgentSeenFor] = useState("");
  const urgentSelected = URGENT_CONCERNS.filter((c) => concerns.has(c));
  const urgentKey = urgentSelected.join("|");

  const toggle = (set: Set<string>, setSet: (s: Set<string>) => void, v: string) => {
    const next = new Set(set);
    next.has(v) ? next.delete(v) : next.add(v);
    setSet(next);
  };

  // 5 input steps (0–4), then the reflection screen (5)
  const INPUTS = 5;
  const SEGMENTS = INPUTS; // one progress pill per input step
  const REFLECTION = 5;

  const compute = (): { data: CheckInData; mood: Mood } => {
    const weatherScore = weather ? WEATHER_SCORE[weather] : 0.5;
    const neg = [...emotions].filter((e) => e !== "Calm").length;

    const stress = clamp((1 - weatherScore) * 0.5 + (neg / 4) * 0.3 + concerns.size * 0.08 + bodyAreas.size * 0.04);
    const support = clamp(["Lonely", "Invisible", "Faking"].filter((e) => emotions.has(e)).length / 2);
    const selfCare = ((sleep ? SLEEP_SCORE[sleep] : 0.5) + water / 5 + (meals ? MEAL_SCORE[meals] : 0.5)) / 3;
    const energy = clamp(selfCare * 0.6 + weatherScore * 0.4);

    let mood: Mood;
    if (stress > 0.6) mood = "overwhelmed";
    else if (stress > 0.42) mood = "stressed";
    else if (energy < 0.4) mood = "tired";
    else if (stress < 0.25 && energy > 0.65) mood = "bright";
    else mood = "balanced";

    return { data: { energy, stress, support }, mood };
  };

  const next = () => {
    // Urgent-care escalation: intercept before advancing past the concerns step
    if (step === 2 && urgentSelected.length > 0 && urgentKey !== urgentSeenFor) {
      setShowUrgent(true);
      return;
    }
    if (step < INPUTS - 1) {
      setStep((s) => s + 1);
    } else {
      // leaving the last step → freeze the reading and show the reflection
      setResult(compute());
      setStep(REFLECTION);
    }
  };
  const back = () => {
    if (step === 0) onCancel();
    else if (step === REFLECTION) setStep(INPUTS - 1);
    else setStep((s) => s - 1);
  };

  // Submit the check-in. HomeScreen commits it, switches to `dest`, then plays
  // the lily transition over that screen — so no reflection screen is shown
  // during/after the transition.
  const finish = (dest: "insights" | "home") => {
    const r = result ?? compute();
    onComplete(r.data, [...emotions], dest);
  };

  /* ============================================================ URGENT SAFETY SCREEN */
  if (showUrgent) {
    const returnToCheckin = () => {
      setUrgentSeenFor(urgentKey);
      setShowUrgent(false);
      setUrgentAction(null);
    };

    return (
      <motion.div
        className="absolute inset-0 z-[60] flex flex-col"
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 32 }}
        transition={{ type: "spring", stiffness: 280, damping: 30 }}
      >
        {/* same background as the check-in flow */}
        <svg className="absolute inset-0 size-full" style={{ zIndex: -1 }} fill="none" preserveAspectRatio="none" viewBox="0 0 402 874">
          <g clipPath="url(#urg-bg-clip)">
            <rect fill="#E0EDC7" height="874" width="402" />
            <g filter="url(#urg-bg-blur)">
              <ellipse cx="201" cy="441.5" fill="url(#urg-bg-grad)" rx="201" ry="441.5" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1083" id="urg-bg-blur" width="602" x="-100" y="-100">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="urg-blur" stdDeviation="50" />
            </filter>
            <radialGradient cx="0" cy="0" gradientTransform="translate(201 441.5) rotate(90) scale(441.5 201)" gradientUnits="userSpaceOnUse" id="urg-bg-grad" r="1">
              <stop stopColor="#FFA0B9" />
              <stop offset="0.60" stopColor="#FEE0E8" stopOpacity="0.8" />
              <stop offset="1" stopColor="#FEE0E8" stopOpacity="0" />
            </radialGradient>
            <clipPath id="urg-bg-clip"><rect fill="white" height="874" width="402" /></clipPath>
          </defs>
        </svg>

        {/* scrollable content */}
        <div className="flex-1 overflow-y-auto px-6 pb-4 pt-[72px]">
          {/* icon */}
          <motion.div
            className="mx-auto mb-6 flex h-[80px] w-[80px] items-center justify-center rounded-full"
            style={{ background: "rgba(255,168,202,0.18)", border: "1.5px solid rgba(255,168,202,0.55)" }}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 320, damping: 22, delay: 0.05 }}
          >
            <ShieldAlert size={38} strokeWidth={1.4} color="#c0507e" />
          </motion.div>

          {/* headline */}
          <motion.h2
            className="text-center text-[22px] leading-[28px]"
            style={{ fontFamily: "'Quicksand:Bold', sans-serif", color: "#1f1f1f" }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.12 }}
          >
            This may need medical attention.
          </motion.h2>

          {/* body */}
          <motion.p
            className="mt-3 text-center text-[14px] leading-[22px]"
            style={{ fontFamily: "'Quicksand:Regular', sans-serif", color: "#5b5b5b" }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
          >
            You noted {listWords(urgentSelected)}. After giving birth, this can sometimes be a sign of a problem that needs care soon. Mantra can&rsquo;t tell the cause, so please check with a healthcare professional.
          </motion.p>

          {/* confirmation states — shown after an action is tapped */}
          <AnimatePresence mode="wait">
            {urgentAction && (
              <motion.div
                key={urgentAction}
                className="mt-6 rounded-[20px] p-5"
                style={{ background: "rgba(255,255,255,0.60)", border: "1px solid rgba(255,255,255,0.72)", backdropFilter: "blur(12px)" }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full" style={{ background: "rgba(255,168,202,0.28)" }}>
                    {urgentAction === "provider" ? (
                      <PhoneCall size={16} color="#c0507e" strokeWidth={1.8} />
                    ) : (
                      <AlertCircle size={16} color="#c0507e" strokeWidth={1.8} />
                    )}
                  </div>
                  <div className="flex-1">
                    {urgentAction === "provider" ? (
                      <>
                        <p className="text-[14px] leading-snug" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#1f1f1f" }}>
                          Contact your midwife, OB, or maternity unit.
                        </p>
                        <p className="mt-1.5 text-[13px] leading-[1.6]" style={{ fontFamily: "'Quicksand:Regular', sans-serif", color: "#6b7a4a" }}>
                          If you can't reach your provider, call your maternity unit directly or seek advice from a nurse line in your area.
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-[14px] leading-snug" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#1f1f1f" }}>
                          If this feels like an emergency, seek immediate care.
                        </p>
                        <p className="mt-1.5 text-[13px] leading-[1.6]" style={{ fontFamily: "'Quicksand:Regular', sans-serif", color: "#6b7a4a" }}>
                          Call your local emergency number or go to the nearest emergency department. Don't wait if symptoms feel severe or are worsening.
                        </p>
                        <a
                          href="tel:911"
                          className="mt-3 flex h-[44px] w-full items-center justify-center gap-2 rounded-[40px] text-[15px] text-white active:scale-[0.98]"
                          style={{ background: "#BE004A", fontFamily: "'Quicksand:Bold', sans-serif" }}
                        >
                          <PhoneCall size={16} strokeWidth={1.9} />
                          Call 911
                        </a>
                        <p className="mt-1.5 text-center text-[12px]" style={{ fontFamily: "'Quicksand:Regular', sans-serif", color: "#6b7a4a" }}>
                          In the US. Outside the US, call your local emergency number.
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* action buttons */}
        <motion.div
          className="flex flex-col gap-3 px-6 pb-[44px] pt-2"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.28 }}
        >
          {!urgentAction ? (
            <>
              <button
                onClick={() => setUrgentAction("provider")}
                className="flex h-[50px] w-full items-center justify-center gap-2 rounded-[40px] text-[15px] active:scale-[0.98]"
                style={{ background: PINK, color: GREEN, fontFamily: "'Quicksand:Bold', sans-serif", boxShadow: "0px 6px 18px -6px rgba(255,143,178,0.65)" }}
              >
                <PhoneCall size={17} strokeWidth={1.9} />
                Contact my care provider
              </button>
              <button
                onClick={() => setUrgentAction("urgent")}
                className="flex h-[50px] w-full items-center justify-center gap-2 rounded-[40px] border-[1.5px] text-[15px] active:scale-[0.98]"
                style={{ borderColor: "#c0507e", color: "#c0507e", background: "rgba(255,255,255,0.55)", fontFamily: "'Quicksand:Bold', sans-serif" }}
              >
                <AlertCircle size={17} strokeWidth={1.9} />
                Get urgent help
              </button>
              <button
                onClick={returnToCheckin}
                className="h-[44px] w-full text-[14px] active:opacity-70"
                style={{ color: "#778538", fontFamily: "'Quicksand:SemiBold', sans-serif" }}
              >
                Return to check-in
              </button>
            </>
          ) : (
            <button
              onClick={returnToCheckin}
              className="h-[50px] w-full rounded-[40px] border-[1.5px] text-[15px] active:scale-[0.98]"
              style={{ borderColor: "#778538", color: "#778538", background: "transparent", fontFamily: "'Quicksand:Bold', sans-serif" }}
            >
              Return to check-in
            </button>
          )}
        </motion.div>
      </motion.div>
    );
  }

  /* ============================================================ REFLECTION SCREEN */
  if (step === REFLECTION && result) {
    const mood = result.mood;
    const topEmotion = [...emotions].find((e) => e !== "Calm") ?? "Anxious";
    const oneThing = ONE_THING[mood];
    const lily = LILY_BY_MOOD[mood];

    // illustrative 7-day trend — taller, blush bars mark the flagged days
    const TREND = [0.45, 0.7, 0.5, 0.95, 0.6, 0.9, 0.55];

    // soft staggered entrance for the stacked "emotional layers"
    const card = (i: number) => ({
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.45, ease: "easeOut", delay: 0.15 + i * 0.12 },
    });

    return (
      <motion.div
        className="absolute inset-0 z-[60] flex flex-col"
        style={{ background: BG }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
      >
        <div className="flex-1 overflow-y-auto px-6 pb-6 pt-[64px]">
          {/* header with living lily */}
          <div className="flex items-start justify-between">
            <div className="flex-1 pr-2 pt-2">
              <p className="mb-1.5 text-[13px] uppercase tracking-[1px]" style={{ color: "#7a5d76", fontFamily: "'Quicksand:SemiBold', sans-serif" }}>
                Today&rsquo;s reflection
              </p>
              <h2 className="text-[26px] leading-[30px]" style={{ fontFamily: "'Quicksand:Bold', sans-serif", color: "#1f1f1f" }}>
                What Mantra noticed today
              </h2>
              <p className="mt-2 text-[14px] leading-[18px]" style={{ color: "#5b5b5b", fontFamily: "'Quicksand:Regular', sans-serif" }}>
                A gentle read on what your mind and body are telling us.
              </p>
            </div>

            {/* lily: emotional-state indicator — slightly more prominent, with a system caption */}
            <div className="flex flex-none flex-col items-center pt-1">
              <div className="relative flex h-[120px] w-[120px] items-center justify-center">
                <motion.div
                  className="pointer-events-none absolute rounded-full"
                  style={{
                    width: 120,
                    height: 120,
                    background: "radial-gradient(closest-side, rgba(255,168,202,0.6), rgba(255,168,202,0) 70%)",
                    filter: "blur(7px)",
                  }}
                  animate={{ opacity: [0.5, 0.85, 0.5], scale: [1, 1.08, 1] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  initial={{ scale: 0.35 + lily.bloom * 0.3, rotate: -14, opacity: 0.6, filter: "brightness(0.85)" }}
                  animate={{ scale: 1, rotate: 0, opacity: 1, filter: "brightness(1.08)" }}
                  transition={{ duration: 1.5, ease: [0.16, 0.62, 0.23, 1] }}
                  style={{ transformOrigin: "50% 90%" }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.03, 1] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.3 }}
                  >
                    <ImageWithFallback src={lily.img} alt="" className="h-[110px] w-[110px] object-contain" />
                  </motion.div>
                </motion.div>
              </div>
              
            </div>
          </div>

          {/* card A — primary emotional summary (most prominent) */}
          <motion.div
            {...card(0)}
            className="mt-6 flex gap-3 rounded-[22px] p-5"
            style={{ backgroundImage: GRAD_BLUSH, boxShadow: "0px 8px 24px -8px rgba(255,143,178,0.55)" }}
          >
            <div className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-full" style={{ background: "rgba(255,168,202,0.35)" }}>
              <Heart size={19} color="#d76d96" fill="rgba(255,168,202,0.5)" strokeWidth={1.6} />
            </div>
            <div className="flex-1">
              <p className="text-[16px] leading-[21px]" style={{ fontFamily: "'Quicksand:Bold', sans-serif", color: "#1f1f1f" }}>
                {REFLECTION_TITLE[mood]}
              </p>
              <p className="mt-1.5 text-[14px] leading-[18px]" style={{ fontFamily: "'Quicksand:Regular', sans-serif", color: "#5e5350" }}>
                {REFLECTION_BODY[mood]}
              </p>
            </div>
          </motion.div>

          {/* card B — pattern insight with a soft mini-trend */}
          <motion.div {...card(1)} className="mt-3 flex gap-3 rounded-[20px] p-4" style={{ backgroundImage: GRAD_LAVENDER }}>
            <div className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-full" style={{ background: "rgba(167,139,202,0.22)" }}>
              <Activity size={19} color="#8a72b8" strokeWidth={1.8} />
            </div>
            <div className="flex-1">
              <p className="text-[13px]" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#1f1f1f" }}>
                {topEmotion} · 4 of last 7 days
              </p>
              <p className="mt-0.5 text-[14px] leading-[18px]" style={{ fontFamily: "'Quicksand:Regular', sans-serif", color: "#6b6275" }}>
                A recurring pattern, gently tracked for Dr. Patel.
              </p>

              {/* mini 7-day trend */}
              <div className="mt-2.5 flex h-[26px] items-end gap-[5px]">
                {TREND.map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-full"
                    style={{ background: h > 0.75 ? "rgba(255,168,202,0.85)" : "rgba(167,139,202,0.35)" }}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: `${Math.max(14, h * 100)}%`, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 + i * 0.06, ease: "easeOut" }}
                  />
                ))}
              </div>

              <motion.span
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1, ease: "easeOut" }}
                className="mt-2.5 inline-block rounded-[16px] px-2.5 py-1 text-[13px]"
                style={{ background: "rgba(255,255,255,0.7)", color: "#7a6aa3", fontFamily: "'Quicksand:SemiBold', sans-serif" }}
              >
                Added to doctor brief
              </motion.span>
            </div>
          </motion.div>

          {/* card C — gentle action (lightest weight) */}
          <motion.div {...card(2)} className="mt-4 flex gap-3 rounded-[18px] p-4" style={{ backgroundImage: GRAD_CREAM, opacity: 0.92 }}>
            <div className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-full" style={{ background: "rgba(118,133,56,0.16)" }}>
              <Leaf size={18} color="#778538" strokeWidth={1.7} />
            </div>
            <div className="flex-1">
              <p className="text-[13px] tracking-[0.5px]" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#6b7549" }}>
                ONE THING FOR TODAY
              </p>
              <p className="mt-1 text-[14px] leading-[19px]" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#3f5932" }}>
                {oneThing.title}
              </p>
              <p className="mt-1 text-[14px] leading-[18px]" style={{ fontFamily: "'Quicksand:Regular', sans-serif", color: "#647154" }}>
                {oneThing.sub}
              </p>
            </div>
          </motion.div>
        </div>

        {/* stacked actions — clear primary / secondary hierarchy */}
        <div className="flex flex-col gap-3 px-6 pb-[40px] pt-2">
          <button
            onClick={() => finish("insights")}
            className="h-[48px] w-full rounded-[40px] text-[16px] active:scale-[0.98]"
            style={{ background: PINK, color: GREEN, fontFamily: "'Quicksand:Bold', sans-serif", boxShadow: "0px 6px 18px -6px rgba(255,143,178,0.7)" }}
          >
            View Insights
          </button>
          <button
            onClick={() => finish("home")}
            className="h-[48px] w-full rounded-[40px] border-[1.5px] text-[16px] active:scale-[0.98]"
            style={{ borderColor: "#778538", color: "#778538", background: "transparent", fontFamily: "'Quicksand:Bold', sans-serif" }}
          >
            Back to Home
          </button>
        </div>
      </motion.div>
    );
  }

  /* ============================================================ INPUT STEPS */
  const filled = Math.min(step + 1, SEGMENTS);

  return (
    <motion.div
      className="absolute inset-0 z-[60] flex flex-col"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
    >
      {/* Figma onboarding gradient background */}
      <svg className="absolute inset-0 size-full" style={{ zIndex: -1 }} fill="none" preserveAspectRatio="none" viewBox="0 0 402 874">
        <g clipPath="url(#checkin-bg-clip)">
          <rect fill="white" height="874" width="402" />
          <rect fill="#E0EDC7" height="874" width="402" />
          <g filter="url(#checkin-bg-blur)">
            <ellipse cx="201" cy="441.5" fill="url(#checkin-bg-grad)" rx="201" ry="441.5" />
          </g>
        </g>
        <defs>
          <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1083" id="checkin-bg-blur" width="602" x="-100" y="-100">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_80_1915" stdDeviation="50" />
          </filter>
          <radialGradient cx="0" cy="0" gradientTransform="translate(201 441.5) rotate(90) scale(441.5 201)" gradientUnits="userSpaceOnUse" id="checkin-bg-grad" r="1">
            <stop stopColor="#FFA0B9" />
            <stop offset="0.595737" stopColor="#FEE0E8" stopOpacity="0.8" />
            <stop offset="1" stopColor="#FEE0E8" stopOpacity="0" />
          </radialGradient>
          <clipPath id="checkin-bg-clip">
            <rect fill="white" height="874" width="402" />
          </clipPath>
        </defs>
      </svg>
      {/* header: label + progress */}
      <div className="px-6 pt-[64px]">
        <p className="text-[14px] tracking-[0.5px] text-left" style={{ color: GREEN, fontFamily: "'Quicksand:SemiBold', sans-serif" }}>
          DAILY CHECK-IN
        </p>
        <div className="mt-4 flex gap-1">
          {Array.from({ length: SEGMENTS }).map((_, i) => (
            <motion.div
              key={i}
              className="h-2 flex-1 rounded-full"
              animate={{ backgroundColor: i < filled ? PINK : "rgba(125,125,125,0.3)" }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
            />
          ))}
        </div>
      </div>

      {/* scrollable step content */}
      <div className="flex-1 overflow-y-auto px-6 pb-6 pt-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {/* ============ STEP 1 — weather */}
            {step === 0 && (
              <>
                <h2 className="text-[18px] leading-[26px]" style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: "#1f1f1f" }}>
                  If today was weather, what would it be?
                </h2>
                <p className="mt-1 text-[14px]" style={{ color: "#5b5b5b", fontFamily: "'Quicksand:Regular', sans-serif" }}>
                  Just go with your gut. No right answer.
                </p>

                <div className="mt-4 flex flex-col gap-2">
                  {WEATHER.map((w) => {
                    const on = weather === w.v;
                    return (
                      <button
                        key={w.v}
                        onClick={() => setWeather(w.v)}
                        className="flex w-full items-center gap-3 rounded-[16px] border px-4 py-3 text-left transition-colors duration-200 backdrop-blur-[12px]"
                        style={{
                          background: on ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.42)",
                          borderColor: on ? "rgba(255,168,202,0.70)" : "rgba(255,255,255,0.62)",
                          boxShadow: on
                            ? "0 2px 12px rgba(255,168,202,0.18), inset 0 1px 0 rgba(255,255,255,0.75)"
                            : "0 2px 8px rgba(63,89,50,0.06), inset 0 1px 0 rgba(255,255,255,0.70)",
                        }}
                      >
                        <span className="flex h-[40px] w-[40px] flex-none items-center justify-center">
                          {w.v === "Partly sunny" ? (
                            <CrayonIcon name="cloudy" size={32} color={on ? "#c0507e" : "#f5b731"} />
                          ) : (
                            <CrayonIcon name={w.icon} size={32} color={on ? "#c0507e" : undefined} />
                          )}
                        </span>
                        <span className="flex-1">
                          <span className="block text-[14px]" style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: "#1f1f1f" }}>
                            {w.v}
                          </span>
                          <span className="block text-[14px]" style={{ fontFamily: "'Quicksand:Regular', sans-serif", color: "#5b5b5b" }}>
                            {w.desc}
                          </span>
                        </span>
                        <span
                          className="flex h-[22px] w-[22px] flex-none items-center justify-center rounded-full"
                          style={{ border: on ? "none" : "1px solid #5b5b5b", background: on ? GREEN : "transparent" }}
                        >
                          {on && <Check size={12} strokeWidth={3} color="#fff" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {/* ============ STEP 2 — emotions spider chart */}
            {step === 1 && (
              <>
                <h2 className="text-[18px] leading-[26px]" style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: "#1f1f1f" }}>
                  Does this feeling have more than one layer?
                </h2>
                <p className="mt-1 text-[14px]" style={{ color: "#5b5b5b", fontFamily: "'Quicksand:Regular', sans-serif" }}>
                  Pick as many as feel true.
                </p>
                <div className="mt-4">
                  <EmotionSpiderChart emotions={emotions} onToggle={(v) => toggle(emotions, setEmotions, v)} wheel />
                </div>

                {/* selected emotion chips (tap to remove) */}
                {emotions.size > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[...emotions].map((e) => (
                      null
                    ))}
                  </div>
                )}
              </>
            )}

            {/* ============ STEP 3 — body map + concerns */}
            {step === 2 && (
              <>
                <h2 className="text-[18px] leading-[26px]" style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: "#1f1f1f" }}>Is your body asking for attention today?</h2>
                <p className="mt-1 text-[14px] leading-[normal]" style={{ color: "#5b5b5b", fontFamily: "'Quicksand:Regular', sans-serif" }}>Tap any area that feels sore, painful, or different. Skip if nothing stands out.</p>

                {/* body map — matches Figma 290×352px proportions */}
                <div className="relative mx-auto mt-3" style={{ width: 290, height: 352 }}>
                  <ImageWithFallback src={bodyMap} alt="Body map" className="h-full w-full object-contain" />
                  {BODY_ZONES.map((z, i) => {
                    const on = bodyAreas.has(z.v);
                    return (
                      <button
                        key={z.v}
                        onClick={() => toggle(bodyAreas, setBodyAreas, z.v)}
                        className="absolute flex h-[44px] w-[44px] -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                        style={{ top: z.top, left: z.left }}
                        aria-label={z.v}
                      >
                        {on ? (
                          <motion.span
                            className="rounded-full border-2 border-white"
                            style={{ width: 14, height: 14, background: "#ffa8ca" }}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                          />
                        ) : (
                          // pulsing hotspot hint — fades in/out so the user knows where to tap
                          <motion.span
                            className="rounded-full"
                            style={{ width: 8, height: 8, background: "rgba(63,89,50,0.45)", boxShadow: "0 0 0 2px rgba(63,89,50,0.14)" }}
                            animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.75, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: i * 0.22 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Physical concerns card (bleeding folded in) */}
                <div className="flex flex-col gap-2">
                  <p className="text-[13px] uppercase tracking-[1.2px]" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#6b7a4a" }}>
                    Any physical concerns?
                  </p>
                  {CONCERNS.map((c) => {
                    const on = concerns.has(c);
                    return (
                      <button
                        key={c}
                        onClick={() => toggle(concerns, setConcerns, c)}
                        className="flex w-full items-center gap-3 rounded-[16px] border px-4 py-3 text-left transition-colors duration-200 backdrop-blur-[12px]"
                        style={{
                          background: on ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.42)",
                          borderColor: on ? "rgba(255,168,202,0.70)" : "rgba(255,255,255,0.62)",
                          boxShadow: on
                            ? "0 2px 12px rgba(255,168,202,0.18), inset 0 1px 0 rgba(255,255,255,0.75)"
                            : "0 2px 8px rgba(63,89,50,0.06), inset 0 1px 0 rgba(255,255,255,0.70)",
                        }}
                      >
                        <span className="flex-1 text-[14px]" style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: on ? "#c0507e" : "#1f1f1f" }}>
                          {c}
                        </span>
                        <span
                          className="flex h-[22px] w-[22px] flex-none items-center justify-center rounded-[6px]"
                          style={{ border: on ? "none" : "1.5px solid #bbb", background: on ? PINK : "transparent" }}
                        >
                          {on && <Check size={12} strokeWidth={3} color="#fff" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {/* ============ STEP 4 — supporting your body */}
            {step === 3 && (
              <>
                <h2 className="text-[18px] leading-[26px]" style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: "#1f1f1f" }}>
                  How did you care for your body today?
                </h2>

                <div className="mt-4 flex flex-col gap-3">
                  <Card title="How was your energy today?">
                    {[
                      { icon: "energy"  as const, label: "Well rested" },
                      { icon: "neutral" as const, label: "A little tired" },
                      { icon: "sleep"   as const, label: "Very tired" },
                      { icon: "moon"    as const, label: "Completely exhausted" },
                    ].map(({ icon, label }) => {
                      const on = sleep === label;
                      return (
                        <button
                          key={label}
                          onClick={() => setSleep(label)}
                          className="flex w-full items-center gap-3 rounded-[12px] border py-2.5 text-left transition-all duration-150 active:scale-[0.98] backdrop-blur-[8px] px-[12px] py-[10px] mx-[0px] my-[10px]"
                          style={{
                            background: on ? "rgba(255,255,255,0.62)" : "rgba(255,255,255,0.32)",
                            borderColor: on ? "rgba(142,196,122,0.70)" : "rgba(255,255,255,0.55)",
                            boxShadow: on
                              ? "0 2px 12px rgba(142,196,122,0.18), inset 0 1px 0 rgba(255,255,255,0.80)"
                              : "inset 0 1px 0 rgba(255,255,255,0.60)",
                          }}
                        >
                          <span className="flex h-[32px] w-[32px] flex-none items-center justify-center">
                            <CrayonIcon name={icon} size={26} color={on ? "#3f5932" : undefined} />
                          </span>
                          <span
                            className="flex-1 text-[14px]"
                            style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: on ? "#3f5932" : "#1f1f1f" }}
                          >
                            {label}
                          </span>
                          <span
                            className="flex h-[20px] w-[20px] flex-none items-center justify-center rounded-full transition-all duration-150"
                            style={{
                              background: on ? GREEN : "transparent",
                              border: `1.5px solid ${on ? GREEN : "rgba(180,180,180,0.7)"}`,
                            }}
                          >
                            {on && <Check size={11} strokeWidth={3} color="#fff" />}
                          </span>
                        </button>
                      );
                    })}
                  </Card>

                  <Card title="Were you able to stay hydrated today?">
                    {[
                      { val: 5, label: "Yes, I drank enough",  renderIcon: (on: boolean) => <CrayonIcon name="droplet" size={26} color={on ? "#3f5932" : undefined} /> },
                      { val: 3, label: "Mostly",               renderIcon: (on: boolean) => (
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                          <defs>
                            <clipPath id="half-drop">
                              <rect x="0" y="12" width="24" height="12" />
                            </clipPath>
                          </defs>
                          {/* outline */}
                          <path d="M12 3 C12 3 5 10 5 15.5 A7 7 0 0 0 19 15.5 C19 10 12 3 12 3Z"
                            stroke={on ? "#3f5932" : "#9aab85"} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                          {/* bottom half fill */}
                          <path d="M12 3 C12 3 5 10 5 15.5 A7 7 0 0 0 19 15.5 C19 10 12 3 12 3Z"
                            fill={on ? "#3f5932" : "#9aab85"} fillOpacity="0.35" clipPath="url(#half-drop)" />
                        </svg>
                      )},
                      { val: 1, label: "It was difficult",     renderIcon: (on: boolean) => (
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                          <path d="M12 3 C12 3 5 10 5 15.5 A7 7 0 0 0 19 15.5 C19 10 12 3 12 3Z"
                            stroke={on ? "#3f5932" : "#9aab85"} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                        </svg>
                      )},
                    ].map(({ val, label, renderIcon }) => {
                      const on = water === val;
                      return (
                        <button
                          key={label}
                          onClick={() => setWater(val)}
                          className="flex w-full items-center gap-3 rounded-[12px] border py-2.5 text-left transition-all duration-150 active:scale-[0.98] backdrop-blur-[8px] px-[12px] py-[10px] mx-[0px] my-[10px]"
                          style={{
                            background: on ? "rgba(255,255,255,0.62)" : "rgba(255,255,255,0.32)",
                            borderColor: on ? "rgba(142,196,122,0.70)" : "rgba(255,255,255,0.55)",
                            boxShadow: on
                              ? "0 2px 12px rgba(142,196,122,0.18), inset 0 1px 0 rgba(255,255,255,0.80)"
                              : "inset 0 1px 0 rgba(255,255,255,0.60)",
                          }}
                        >
                          <span className="flex h-[32px] w-[32px] flex-none items-center justify-center">
                            {renderIcon(on)}
                          </span>
                          <span
                            className="flex-1 text-[14px]"
                            style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: on ? "#3f5932" : "#1f1f1f" }}
                          >
                            {label}
                          </span>
                          <span
                            className="flex h-[20px] w-[20px] flex-none items-center justify-center rounded-full transition-all duration-150"
                            style={{
                              background: on ? GREEN : "transparent",
                              border: `1.5px solid ${on ? GREEN : "rgba(180,180,180,0.7)"}`,
                            }}
                          >
                            {on && <Check size={11} strokeWidth={3} color="#fff" />}
                          </span>
                        </button>
                      );
                    })}
                  </Card>

                  <Card title="How was your appetite today?">
                    {([
                      {
                        label: "Normal",
                        renderIcon: (on: boolean) => <CrayonIcon name="plate" size={26} color={on ? "#3f5932" : undefined} />,
                      },
                      {
                        label: "Ate less than usual",
                        renderIcon: (on: boolean) => {
                          const c = on ? "#3f5932" : "#9aab85";
                          return (
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                              {/* plate ellipse */}
                              <ellipse cx="12" cy="17" rx="7.5" ry="2" stroke={c} strokeWidth="1.6" strokeLinecap="round" fill={c} fillOpacity="0.12" />
                              {/* tiny food scoop left of center */}
                              <path d="M8.5 17 C8.5 14 10 12.8 10.5 17" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill={c} fillOpacity="0.22" />
                              {/* fork handle */}
                              <line x1="17" y1="8" x2="17" y2="14" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
                              {/* fork tines */}
                              <line x1="15.5" y1="5" x2="15.5" y2="9" stroke={c} strokeWidth="1.2" strokeLinecap="round" />
                              <line x1="17" y1="4.5" x2="17" y2="9" stroke={c} strokeWidth="1.2" strokeLinecap="round" />
                              <line x1="18.5" y1="5" x2="18.5" y2="9" stroke={c} strokeWidth="1.2" strokeLinecap="round" />
                              <path d="M15.5 9 Q17 10 18.5 9" stroke={c} strokeWidth="1.2" strokeLinecap="round" fill="none" />
                            </svg>
                          );
                        },
                      },
                      {
                        label: "Hard to eat",
                        renderIcon: (on: boolean) => {
                          const c = on ? "#3f5932" : "#9aab85";
                          return (
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                              {/* plate */}
                              <ellipse cx="12" cy="17" rx="7.5" ry="2" stroke={c} strokeWidth="1.6" strokeLinecap="round" fill={c} fillOpacity="0.10" />
                              {/* fork */}
                              <line x1="8" y1="13" x2="8" y2="17" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
                              <line x1="7" y1="9" x2="7" y2="12" stroke={c} strokeWidth="1.2" strokeLinecap="round" />
                              <line x1="8" y1="8.5" x2="8" y2="12" stroke={c} strokeWidth="1.2" strokeLinecap="round" />
                              <line x1="9" y1="9" x2="9" y2="12" stroke={c} strokeWidth="1.2" strokeLinecap="round" />
                              <path d="M7 12 Q8 13 9 12" stroke={c} strokeWidth="1.2" strokeLinecap="round" fill="none" />
                              {/* X over plate = can't eat */}
                              <line x1="13" y1="10" x2="17" y2="14" stroke={c} strokeWidth="1.6" strokeLinecap="round" />
                              <line x1="17" y1="10" x2="13" y2="14" stroke={c} strokeWidth="1.6" strokeLinecap="round" />
                            </svg>
                          );
                        },
                      },
                      {
                        label: "Ate more than usual",
                        renderIcon: (on: boolean) => {
                          const c = on ? "#3f5932" : "#9aab85";
                          return (
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                              {/* bowl rim */}
                              <line x1="4" y1="15" x2="20" y2="15" stroke={c} strokeWidth="1.6" strokeLinecap="round" />
                              {/* bowl body */}
                              <path d="M5 15 Q5 20 12 20 Q19 20 19 15" stroke={c} strokeWidth="1.6" strokeLinecap="round" fill="none" />
                              {/* overflowing mound */}
                              <path d="M6.5 15 C6.5 10.5 9 7 12 7 C15 7 17.5 10.5 17.5 15" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill={c} fillOpacity="0.22" />
                              {/* extra drip on side */}
                              <path d="M17.5 15 Q18.5 17 18 18.5" stroke={c} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.6" />
                            </svg>
                          );
                        },
                      },
                    ] as { label: string; renderIcon: (on: boolean) => React.ReactNode }[]).map(({ label, renderIcon }) => {
                      const on = meals === label;
                      return (
                        <button
                          key={label}
                          onClick={() => setMeals(label)}
                          className="flex w-full items-center gap-3 rounded-[12px] border py-2.5 text-left transition-all duration-150 active:scale-[0.98] backdrop-blur-[8px] px-[12px] py-[10px] mx-[0px] my-[10px]"
                          style={{
                            background: on ? "rgba(255,255,255,0.62)" : "rgba(255,255,255,0.32)",
                            borderColor: on ? "rgba(142,196,122,0.70)" : "rgba(255,255,255,0.55)",
                            boxShadow: on
                              ? "0 2px 12px rgba(142,196,122,0.18), inset 0 1px 0 rgba(255,255,255,0.80)"
                              : "inset 0 1px 0 rgba(255,255,255,0.60)",
                          }}
                        >
                          <span className="flex h-[32px] w-[32px] flex-none items-center justify-center">
                            {renderIcon(on)}
                          </span>
                          <span
                            className="flex-1 text-[14px]"
                            style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: on ? "#3f5932" : "#1f1f1f" }}
                          >
                            {label}
                          </span>
                          <span
                            className="flex h-[20px] w-[20px] flex-none items-center justify-center rounded-full transition-all duration-150"
                            style={{
                              background: on ? GREEN : "transparent",
                              border: `1.5px solid ${on ? GREEN : "rgba(180,180,180,0.7)"}`,
                            }}
                          >
                            {on && <Check size={11} strokeWidth={3} color="#fff" />}
                          </span>
                        </button>
                      );
                    })}
                  </Card>

                </div>
              </>
            )}

            {/* ============ STEP 5 — support & confidence */}
            {step === 4 && (
              <>
                <h2 className="text-[18px] leading-[26px]" style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: "#1f1f1f" }}>
                  Support &amp; Confidence
                </h2>
                <p className="mt-1 text-[14px]" style={{ color: "#5b5b5b", fontFamily: "'Quicksand:Regular', sans-serif" }}>
                  Two quick questions, just for you.
                </p>

                <div className="mt-5 flex flex-col gap-4">
                  {/* Question 1 */}
                  <div
                    className="rounded-[20px] p-5 backdrop-blur-[12px]"
                    style={{
                      background: "rgba(255,255,255,0.50)",
                      border: "1px solid rgba(255,255,255,0.64)",
                      boxShadow: "0 4px 20px rgba(63,89,50,0.07), inset 0 1px 0 rgba(255,255,255,0.75)",
                    }}
                  >
                    <p className="text-[15px]" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#1f1f1f" }}>
                      Did you feel supported today?
                    </p>
                    <p className="mt-1 text-[13px] leading-[1.5]" style={{ fontFamily: "'Quicksand:Regular', sans-serif", color: "#6b7a4a" }}>
                      Support can come from a partner, family, friends, or simply feeling like you weren't alone.
                    </p>
                    <div className="mt-3 flex flex-col gap-2">
                      {[
                        { icon: "heart"  as const, label: "Yes, I felt cared for" },
                        { icon: "sun"    as const, label: "Mostly" },
                        { icon: "cloudy" as const, label: "A little" },
                        { icon: "rain"   as const, label: "Not today" },
                      ].map(({ icon, label }) => {
                        const on = supported === label;
                        return (
                          <button
                            key={label}
                            onClick={() => setSupported(label)}
                            className="flex w-full items-center gap-3 rounded-[14px] border px-4 py-3 text-left transition-all duration-150 active:scale-[0.98] backdrop-blur-[8px]"
                            style={{
                              background: on ? "rgba(255,255,255,0.62)" : "rgba(255,255,255,0.32)",
                              borderColor: on ? "rgba(142,196,122,0.70)" : "rgba(255,255,255,0.55)",
                              boxShadow: on
                                ? "0 2px 12px rgba(142,196,122,0.18), inset 0 1px 0 rgba(255,255,255,0.80)"
                                : "inset 0 1px 0 rgba(255,255,255,0.60)",
                            }}
                          >
                            <span className="flex h-[36px] w-[36px] flex-none items-center justify-center">
                              <CrayonIcon name={icon} size={28} color={on ? "#3f5932" : undefined} />
                            </span>
                            <span
                              className="flex-1 text-[14px]"
                              style={{
                                fontFamily: "'Quicksand:Medium', sans-serif",
                                color: on ? "#3f5932" : "#1f1f1f",
                              }}
                            >
                              {label}
                            </span>
                            {on && (
                              <span
                                className="flex h-[20px] w-[20px] flex-none items-center justify-center rounded-full"
                                style={{ background: GREEN }}
                              >
                                <Check size={11} strokeWidth={3} color="#fff" />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Question 2 */}
                  <div
                    className="rounded-[20px] p-5 backdrop-blur-[12px]"
                    style={{
                      background: "rgba(255,255,255,0.50)",
                      border: "1px solid rgba(255,255,255,0.64)",
                      boxShadow: "0 4px 20px rgba(63,89,50,0.07), inset 0 1px 0 rgba(255,255,255,0.75)",
                    }}
                  >
                    <p className="text-[15px]" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#1f1f1f" }}>
                      How confident did you feel caring for yourself and your baby today?
                    </p>
                    <p className="mt-1 text-[13px] leading-[1.5]" style={{ fontFamily: "'Quicksand:Regular', sans-serif", color: "#6b7a4a" }}>
                      {"There's no right answer—every day is different."}
                    </p>
                    <div className="mt-3 flex flex-col gap-2">
                      {[
                        { icon: "flower"   as const, label: "Very confident" },
                        { icon: "lotus"    as const, label: "Mostly confident" },
                        { icon: "leaf"     as const, label: "Unsure" },
                        { icon: "recovery" as const, label: "I struggled today" },
                      ].map(({ icon, label }) => {
                        const on = confidence === label;
                        return (
                          <button
                            key={label}
                            onClick={() => setConfidence(label)}
                            className="flex w-full items-center gap-3 rounded-[14px] border px-4 py-3 text-left transition-all duration-150 active:scale-[0.98] backdrop-blur-[8px]"
                            style={{
                              background: on ? "rgba(255,255,255,0.62)" : "rgba(255,255,255,0.32)",
                              borderColor: on ? "rgba(142,196,122,0.70)" : "rgba(255,255,255,0.55)",
                              boxShadow: on
                                ? "0 2px 12px rgba(142,196,122,0.18), inset 0 1px 0 rgba(255,255,255,0.80)"
                                : "inset 0 1px 0 rgba(255,255,255,0.60)",
                            }}
                          >
                            <span className="flex h-[36px] w-[36px] flex-none items-center justify-center">
                              <CrayonIcon name={icon} size={28} color={on ? "#3f5932" : undefined} />
                            </span>
                            <span
                              className="flex-1 text-[14px]"
                              style={{
                                fontFamily: "'Quicksand:Medium', sans-serif",
                                color: on ? "#3f5932" : "#1f1f1f",
                              }}
                            >
                              {label}
                            </span>
                            {on && (
                              <span
                                className="flex h-[20px] w-[20px] flex-none items-center justify-center rounded-full"
                                style={{ background: GREEN }}
                              >
                                <Check size={11} strokeWidth={3} color="#fff" />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* fixed bottom button row */}
      <div className="flex gap-3 px-6 pb-[40px] pt-2">
        <button
          onClick={back}
          className="h-[48px] flex-1 rounded-[40px] border-[1.5px] text-[16px]"
          style={{ borderColor: "#778538", color: "#778538", background: "transparent", fontFamily: "'Quicksand:Bold', sans-serif" }}
        >
          Back
        </button>
        <button
          onClick={next}
          className="h-[48px] flex-1 rounded-[40px] text-[16px]"
          style={{ background: PINK, color: GREEN, fontFamily: "'Quicksand:Bold', sans-serif" }}
        >
          {step === INPUTS - 1 ? "Done" : "Next"}
        </button>
      </div>
    </motion.div>
  );
}
