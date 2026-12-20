import { useState, useEffect } from "react";
import { motion, AnimatePresence as AP } from "motion/react";

import { SplashWelcome } from "./SplashWelcome";
import { CrayonIcon } from "./CrayonIcon";
import { ROLES, type Role, ONBOARDING_COPY, type OnboardingCopy } from "../lib/roles";
import NameDate from "../../imports/Onboarding1-2";
import lilyImg from "../../imports/image.png";
import yellowLilyImg from "../../imports/Onboarding3-1/58749777cca62d8ec3dbbfea162874d36824a4dc.png";
import BirthType from "../../imports/Onboarding2";
import BodyScreen from "../../imports/Onboarding3";
import MindScreen from "../../imports/Onboarding4";
import ContextScreen from "../../imports/Onboarding6";
import CornerScreen from "../../imports/Onboarding5-3";
import ReadyScreen from "../../imports/Onboarding-1";

/* ---------------------------------------------------------------- state */

export interface UserData {
  name: string;
  birthDate: string; // yyyy-mm-dd
  birthType: string;
  body: string[];
  mind: string[];
  context: string[];
  /** who the user is signing up as — chosen in onboarding, switchable later */
  role: Role;
  /** for non-mother roles: the mother they've paired with */
  connectedTo?: { name: string; handle: string };
  /** upcoming appointment date yyyy-mm-dd — separate from birthDate */
  appointmentDate?: string;
  /** support circle members */
  circleMembers?: CircleMember[];
  /** true once the user has entered a birth date (birthDate starts as a placeholder) */
  birthDateSet?: boolean;
}

export interface ScreenProps {
  data: UserData;
  setData: (patch: Partial<UserData>) => void;
  next: () => void;
  prev: () => void;
  goHome: () => void;
}

const DAY = 86_400_000;

export function daysPostpartum(birthDate: string) {
  if (!birthDate) return 0;
  const diff = Date.now() - new Date(birthDate + "T00:00:00").getTime();
  return Math.max(0, Math.floor(diff / DAY));
}
export function weekNumber(birthDate: string) {
  return Math.floor(daysPostpartum(birthDate) / 7) + 1;
}
export function weeksPostpartum(birthDate: string) {
  return Math.max(1, Math.round(daysPostpartum(birthDate) / 7));
}

/* ------------------------------------------------------------- helpers */

/* Soft-spring easing: gentle overshoot that reads as "organic" */
const SOFT_SPRING = { type: "spring", stiffness: 340, damping: 28 } as const;
const EASE_OUT_SOFT = { duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] } as const;

function Hit({
  l,
  t,
  w,
  h,
  onClick,
  selected,
  radius = 30,
}: {
  l: number;
  t: number;
  w: number;
  h: number;
  onClick: () => void;
  selected?: boolean;
  radius?: number;
}) {
  return (
    <>
      {/*
        Selection overlay — always mounted so motion can cross-fade between
        the selected and unselected visual states rather than pop in/out.
        Two shadows are kept structurally identical in both states so that
        motion's CSS shadow interpolator can smoothly tween each value.
          shadow[0] = outer warm glow (fades on deselect)
          shadow[1] = inset border stroke (shrinks to 0px on deselect)
      */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ left: l, top: t, width: w, height: h, borderRadius: radius }}
        initial={false}
        animate={
          selected
            ? {
                backgroundColor: "rgba(255,168,202,0.30)",
                boxShadow:
                  "0 6px 22px -4px rgba(255,168,202,0.55), inset 0 0 0 2px rgba(63,89,50,1)",
              }
            : {
                backgroundColor: "rgba(255,168,202,0)",
                boxShadow:
                  "0 0px 0px 0px rgba(255,168,202,0), inset 0 0 0 0px rgba(63,89,50,0)",
              }
        }
        transition={EASE_OUT_SOFT}
      />

      {/* Tap target — gives a gentle press-down on every tap */}
      <motion.button
        aria-label="option"
        onClick={onClick}
        className="absolute cursor-pointer"
        style={{ left: l, top: t, width: w, height: h, borderRadius: radius }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.14, ease: "easeOut" }}
      >
      </motion.button>
    </>
  );
}

function toggle(list: string[], v: string) {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

/* ------------------------------------------------------------- screens */

export function SplashScreen({ next, goHome }: ScreenProps) {
  return (
    <div className="relative size-full">
      <SplashWelcome />
      <button
        onClick={next}
        className="absolute cursor-pointer rounded-[35px]"
        style={{ left: 81, top: 389, width: 240, height: 48 }}
        aria-label="Start Your Journey"
      />
      <button
        onClick={goHome}
        className="absolute cursor-pointer rounded-[35px]"
        style={{ left: 81, top: 455, width: 240, height: 48 }}
        aria-label="I already have an account"
      />
    </div>
  );
}

/* Onboarding step — "Who are you here as?" Captures the care-network role the
 * user is signing up as. Matches the onboarding visual language; switchable
 * later from the in-app role indicator. */
export function RoleSelectScreen({ data, setData, next, prev }: ScreenProps) {
  const selected = data.role ?? "mother";

  return (
    <div className="relative size-full overflow-hidden" style={{ background: "#e2ecc9" }}>
      {/* soft pink radial glow over sage — matches onboarding background */}
      <svg className="absolute inset-0 size-full pointer-events-none" fill="none" preserveAspectRatio="none" viewBox="0 0 402 874" aria-hidden>
        <defs>
          <radialGradient cx="0" cy="0" gradientTransform="translate(201 300) rotate(90) scale(340 201)" gradientUnits="userSpaceOnUse" id="rs-grad" r="1">
            <stop stopColor="#FFA0B9" stopOpacity="0.45" />
            <stop offset="1" stopColor="#FEE0E8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="201" cy="300" fill="url(#rs-grad)" rx="201" ry="340" />
      </svg>

      <div className="absolute inset-0 flex flex-col px-6 pt-[120px] pb-[40px]">
        <p className="text-[14px] uppercase tracking-[1px]" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#6b7549" }}>
          Welcome to Mantra
        </p>
        <h1 className="mt-2 text-[26px] leading-[31px] text-[#1f1f1f]" style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}>
          Who are you here as?
        </h1>
        <p className="mt-2 text-[14px] leading-[20px] text-[#4f4f4f]" style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}>
          Mantra is a circle of care. This shapes how the app speaks to you — you can change it anytime.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          {ROLES.map((r) => {
            const on = selected === r.id;
            return (
              <button
                key={r.id}
                onClick={() => setData({ role: r.id })}
                className="flex items-start gap-3 rounded-[18px] p-4 text-left transition-all active:scale-[0.98]"
                style={{
                  background: on ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.4)",
                  border: `1.5px solid ${on ? r.accent : "rgba(255,255,255,0.6)"}`,
                  boxShadow: on ? "0px 2px 10px rgba(71,22,22,0.08)" : "none",
                }}
              >
                <span
                  className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full"
                  style={{ background: `${r.accent}33` }}
                >
                  <CrayonIcon name={r.icon} size={26} />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-[16px]" style={{ fontFamily: "'Quicksand:Bold', sans-serif", color: "#1f1f1f" }}>
                      {r.label}
                    </p>
                    {r.id === "mother" && (
                      <span className="rounded-full px-2 py-0.5 text-[11px]" style={{ background: "rgba(119,133,56,0.15)", color: "#3f5932", fontFamily: "'Quicksand:SemiBold', sans-serif" }}>
                        Primary user
                      </span>
                    )}
                    {on && (
                      <span className="ml-auto flex h-[20px] w-[20px] items-center justify-center rounded-full" style={{ background: r.accent }}>
                        <svg width="11" height="9" viewBox="0 0 11 9" fill="none"><path d="M1 4.5L4 7.5L10 1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[13px] leading-[18px] text-[#4f4f4f]" style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}>
                    {r.blurb}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-auto flex gap-3 pt-6">
          <button
            onClick={prev}
            className="h-[48px] flex-1 rounded-[40px] border-[1.5px] text-[16px] font-bold"
            style={{ borderColor: "#778538", color: "#778538", background: "transparent", fontFamily: "'Quicksand:Bold', sans-serif" }}
          >
            Back
          </button>
          <button
            onClick={next}
            className="h-[48px] flex-1 rounded-[40px] text-[16px] active:scale-[0.98] font-bold"
            style={{ background: "#ffa8ca", color: "#3f5932", fontFamily: "'Quicksand:Bold', sans-serif" }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

function postpartumMessage(birthDate: string): string {
  if (!birthDate) return "";
  const wk = weeksPostpartum(birthDate);
  let second: string;
  if (wk <= 2) {
    second = "This is one of the earliest and most sensitive recovery phases.";
  } else if (wk <= 6) {
    second = "This is one of the most emotionally and physically sensitive recovery phases.";
  } else if (wk <= 12) {
    second = "Your body is gradually stabilizing, but changes are still very normal.";
  } else {
    second = "You are in a longer-term recovery phase. Your rhythm is rebuilding over time.";
  }
  return `You're in week ${wk} of your fourth trimester. ${second}`;
}

/* ---- DD/MM/YYYY helpers ---------------------------------------------- */

/** yyyy-mm-dd -> dd/mm/yyyy */
function isoToDisplay(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return "";
  return `${d}/${m}/${y}`;
}

/** dd/mm/yyyy -> yyyy-mm-dd, or "" if not a valid, non-future date */
function displayToIso(display: string): string {
  const m = display.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m) return "";
  const d = +m[1];
  const mo = +m[2];
  const y = +m[3];
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return "";
  const date = new Date(y, mo - 1, d);
  // reject overflow (e.g. 31/02) and future dates
  if (date.getFullYear() !== y || date.getMonth() !== mo - 1 || date.getDate() !== d)
    return "";
  if (date.getTime() > Date.now()) return "";
  return `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

/** auto-insert slashes while typing dd/mm/yyyy */
function formatTyping(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(
    (p) => p.length > 0,
  );
  return parts.join("/");
}

/**
 * Lily that "awakens" when the postpartum state is revealed.
 * 3-stage organic bloom (bud -> unfolding -> full bloom) on mount,
 * then a very subtle continuous breathing pulse. Mounts only when revealed,
 * so the sequence is tied to the reveal — never plays on load or partial input.
 */
function LilyBloom() {
  return (
    <motion.div
      className="absolute pointer-events-none flex items-center justify-center"
      style={{ left: 0, top: 436, width: "100%", height: 221 }}
      aria-hidden
    >
      {/* Stage 1->3: bud unfolds. Easing is a soft natural ease-out (no bounce). */}
      <motion.div
        initial={{ scale: 0.2, rotate: -16, opacity: 0.7, filter: "brightness(0.82)" }}
        animate={{ scale: 1, rotate: 0, opacity: 1, filter: "brightness(1.12)" }}
        transition={{ duration: 1.6, ease: [0.16, 0.62, 0.23, 1] }}
        style={{ transformOrigin: "50% 90%" }}
      >
        {/* Full bloom: gentle breathing pulse (~2% scale), like a living plant. */}
        <motion.img
          src={lilyImg}
          alt=""
          width={175}
          height={175}
          className="object-contain"
          style={{ display: "block" }}
          animate={{ scale: [1, 1.02, 1] }}
          transition={{
            duration: 5,
            ease: "easeInOut",
            repeat: Infinity,
            delay: 1.4, // start breathing only once the bloom has settled
          }}
        />
      </motion.div>
    </motion.div>
  );
}

/* Role-adaptive onboarding heading. The baked Figma titles are written for the
 * mother ("your body", "your name"…). For each non-mother role the viewer is
 * looking at *her* with a different relational stance, so we cover the original
 * title and re-render it from per-role copy in ONBOARDING_COPY. Mother always
 * keeps the original baked copy untouched.
 *
 * Each step has its own layout slot (cover band + title/sub/prompt positions)
 * that mirrors the baked Figma heading, so the replacement reads as if it had
 * always been there.
 */
type StepKey = keyof OnboardingCopy;
type StepLayout = {
  cover: { top: number; height: number };
  title: { top: number; left: number; w: number; center?: boolean };
  sub?: { top: number; left: number; w: number; center?: boolean };
  prompt?: { top: number; left: number; w: number };
};

/* Layout slots matched to each imported Figma frame's baked title region. */
const STEP_LAYOUT: Record<StepKey, StepLayout> = {
  nameQ: {
    cover: { top: 140, height: 60 },
    title: { top: 179, left: 0, w: 402, center: true },
    sub:   { top: 149, left: 0, w: 402, center: true },
  },
  dateQ: {
    cover: { top: 310, height: 52 },
    title: { top: 318, left: 25, w: 353 },
    sub:   { top: 347, left: 0, w: 402, center: true },
  },
  birthType: {
    cover: { top: 146, height: 72 },
    title: { top: 154, left: 25, w: 320 },
  },
  body: {
    cover: { top: 142, height: 64 },
    sub:   { top: 150, left: 25, w: 369 },
    prompt: { top: 180, left: 25, w: 361 },
    title: { top: -9999, left: 0, w: 0 }, // body uses sub+prompt as the visible heading
  },
  mind: {
    cover: { top: 142, height: 64 },
    sub:   { top: 150, left: 25, w: 361 },
    prompt: { top: 180, left: 25, w: 361 },
    title: { top: -9999, left: 0, w: 0 },
  },
  context: {
    cover: { top: 146, height: 88 },
    title: { top: 154, left: 25, w: 348 },
    sub:   { top: 207, left: 25, w: 346 },
  },
  corner: {
    cover: { top: 144, height: 60 },
    title: { top: 152, left: 25, w: 320 },
    sub:   { top: 178, left: 25, w: 316 },
  },
};

function RoleTitle({ role, step }: { role: Role; step: StepKey }) {
  if (role === "mother") return null;
  const layout = STEP_LAYOUT[step];
  const copy = ONBOARDING_COPY[role][step];

  const title = (text: string, pos: StepLayout["title"]) => (
    <p
      className="absolute"
      style={{
        left: pos.left,
        top: pos.top,
        width: pos.w,
        textAlign: pos.center ? "center" : "left",
        fontSize: 18,
        lineHeight: "normal",
        wordBreak: "break-word",
        color: "#000",
        fontWeight: 700,
        fontFamily: "'Quicksand:Bold', sans-serif",
      }}
    >
      {text}
    </p>
  );
  const italic = (text: string, pos: NonNullable<StepLayout["sub"]>) => (
    <p
      className="absolute"
      style={{
        left: pos.left,
        top: pos.top,
        width: pos.w,
        textAlign: pos.center ? "center" : "left",
        fontSize: 18,
        lineHeight: "normal",
        wordBreak: "break-word",
        color: "#3f5932",
        fontStyle: "italic",
        fontFamily: "'Lato:Medium Italic', sans-serif",
      }}
    >
      {text}
    </p>
  );

  return (
    <div className="absolute inset-0 pointer-events-none">
      <div
        className="absolute"
        style={{ left: 12, top: layout.cover.top, width: 378, height: layout.cover.height, background: "#eaf5dd" }}
      />
      {copy.title && layout.title.top > -1 && title(copy.title, layout.title)}
      {copy.sub && layout.sub && italic(copy.sub, layout.sub)}
      {copy.prompt && layout.prompt && title(copy.prompt, layout.prompt)}
    </div>
  );
}

export function NameDateScreen({ data, setData, next, prev }: ScreenProps) {
  // local input draft (dd/mm/yyyy text). Starts from the committed birth date
  // when the user already entered one, so going Back and forth keeps it.
  const [draft, setDraft] = useState(() =>
    data.birthDateSet && data.birthDate ? isoToDisplay(data.birthDate) : "",
  );
  // "revealed" flips on only after a complete + valid date settles (debounced)
  const [revealed, setRevealed] = useState(() => !!(data.birthDateSet && data.birthDate));

  const validIso = displayToIso(draft);

  // STATE MACHINE
  //   empty       -> no/blank input
  //   typing       -> partial or invalid input
  //   revealed     -> complete valid date, debounce elapsed
  const phase: "empty" | "typing" | "revealed" = revealed
    ? "revealed"
    : draft.length === 0
      ? "empty"
      : "typing";

  // Debounced auto-trigger: once the user stops typing for 400ms AND the date
  // is complete + valid, calculate weeks and reveal. No button required.
  useEffect(() => {
    if (!validIso) {
      setRevealed(false);
      return;
    }
    const t = setTimeout(() => {
      setData({ birthDate: validIso, birthDateSet: true });
      setRevealed(true);
    }, 400);
    return () => clearTimeout(t);
  }, [validIso]);

  const msg = phase === "revealed" ? postpartumMessage(validIso) : "";

  const onType = (raw: string) => {
    setDraft(formatTyping(raw));
    setRevealed(false); // any edit collapses back out of revealed state
  };

  const onPick = (iso: string) => {
    if (!iso) return;
    setDraft(isoToDisplay(iso));
    setRevealed(false);
  };

  return (
    <div className="relative size-full">
      <NameDate />

      <RoleTitle role={data.role} step="nameQ" />
      <RoleTitle role={data.role} step="dateQ" />

      {/* name input */}
      <input
        value={data.name}
        onChange={(e) => setData({ name: e.target.value })}
        placeholder="Your name"
        className="absolute bg-white rounded-[8px] outline-none px-[20px] text-[16px] text-[#274418] border border-[#ccc] focus:border-[#3f5932]"
        style={{
          left: 24.5,
          top: 208,
          width: 353,
          height: 64,
          fontFamily: "'Quicksand:SemiBold', sans-serif",
        }}
      />

      {/* birth date input — calendar icon on the left, typed DD/MM/YYYY after it */}
      <div
        className="absolute bg-white rounded-[8px] flex items-center overflow-hidden"
        style={{
          left: 24.5,
          top: 377,
          width: 353,
          height: 64,
          border: `1px solid ${draft && !validIso ? "#c2452f" : "#ccc"}`,
        }}
      >
        {/* calendar icon button — wraps a native date picker */}
        <label
          className="flex-shrink-0 flex items-center justify-center cursor-pointer relative"
          style={{ width: 56, height: "100%" }}
          aria-label="Open calendar"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M8 2V5M16 2V5M3.5 9.5H20.5M4 4H20C20.5523 4 21 4.44772 21 5V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V5C3 4.44772 3.44772 4 4 4Z"
              stroke="#274418"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <input
            type="date"
            value={validIso}
            max={new Date().toISOString().slice(0, 10)}
            onChange={(e) => onPick(e.target.value)}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
        </label>
        <input
          inputMode="numeric"
          value={draft}
          onChange={(e) => onType(e.target.value)}
          placeholder="dd/mm/yyyy"
          className="flex-1 h-full bg-transparent outline-none pr-[16px] text-[16px] text-[#3f5932]"
          style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
        />
      </div>

      {/* blooming lily — awakens only on reveal, behind the message */}
      <AP>{phase === "revealed" && <LilyBloom key="lily" />}</AP>

      {/* dynamic postpartum message — reserved space, fades in only when revealed */}
      <div
        className="absolute flex items-center justify-center text-center px-[16px]"
        style={{ left: 20, top: 657, width: 362, minHeight: 56, background: "transparent" }}
      >
        <AP mode="wait">
          {msg && (
            <motion.span
              key={msg}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="italic text-[16px] text-[#3f5932] leading-snug"
              style={{ fontFamily: "'Lato:Medium Italic', sans-serif" }}
            >
              {msg}
            </motion.span>
          )}
        </AP>
      </div>

      <div className="absolute flex gap-3" style={{ left: 16, top: 784, width: 370, height: 48 }}>
        <button
          onClick={prev}
          className="flex-1 h-full rounded-[40px] border-[1.5px] text-[16px] font-bold"
          style={{ borderColor: "#778538", color: "#778538", background: "transparent", fontFamily: "'Quicksand:Bold', sans-serif" }}
        >
          Back
        </button>
        <button
          onClick={next}
          disabled={phase !== "revealed"}
          className="flex-1 h-full rounded-[40px] text-[16px] font-bold"
          style={{
            background: "#ffa8ca",
            color: "#3f5932",
            fontFamily: "'Quicksand:Bold', sans-serif",
            opacity: phase === "revealed" ? 1 : 0.4,
            cursor: phase === "revealed" ? "pointer" : "default",
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

/** small back affordance top-left (consistent across steps) */
function BackChip({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="absolute left-[16px] top-[44px] z-10 flex items-center gap-1 rounded-full bg-white/70 px-3 py-1 text-[13px] text-[#3f5932] backdrop-blur-sm active:scale-95"
      style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
    >
      ← Back
    </button>
  );
}

export function BirthTypeScreen({ data, setData, next, prev }: ScreenProps) {
  const opts = [
    { v: "Vaginal", t: 260 },
    { v: "C-section", t: 323 },
    { v: "Unplanned C-section", t: 386 },
    { v: "Prefer not to say", t: 449 },
  ];
  return (
    <div className="relative size-full lily-stage">
      <BirthType />
      <RoleTitle role={data.role} step="birthType" />
      {opts.map((o) => (
        <Hit
          key={o.v}
          l={24.5}
          t={o.t}
          w={353}
          h={48}
          radius={30}
          selected={data.birthType === o.v}
          onClick={() => setData({ birthType: o.v })}
        />
      ))}
      <button
        onClick={prev}
        className="absolute cursor-pointer rounded-[35px]"
        style={{ left: 16, top: 784, width: 181, height: 48 }}
        aria-label="Back"
      />
      <button
        onClick={next}
        className="absolute cursor-pointer rounded-[40px]"
        style={{ left: 205, top: 784, width: 181, height: 48 }}
        aria-label="Next"
      />
    </div>
  );
}

const BODY = [
  { v: "Deep exhausted", l: 27, t: 212 },
  { v: "Pain or soreness", l: 208, t: 212 },
  { v: "Skipping meals", l: 27, t: 328 },
  { v: "Unrecognisable", l: 208, t: 328 },
  { v: "Random tears", l: 27, t: 444 },
  { v: "Wired, can't rest", l: 208, t: 442 },
  { v: "Heart racing", l: 27, t: 560 },
  { v: "Holding up okay", l: 208, t: 560 },
];

export function BodyFeelingsScreen({ data, setData, next, prev }: ScreenProps) {
  return (
    <div className="relative size-full lily-stage">
      <BodyScreen />
      <RoleTitle role={data.role} step="body" />
      <div className="absolute pointer-events-none" data-name="10 1" style={{ left: -49, top: 661, width: 135, height: 135 }}>
        <img src={yellowLilyImg} alt="" className="size-full object-cover" />
      </div>
      {BODY.map((o) => (
        <Hit
          key={o.v}
          l={o.l}
          t={o.t}
          w={167}
          h={98}
          radius={12}
          selected={data.body.includes(o.v)}
          onClick={() => setData({ body: toggle(data.body, o.v) })}
        />
      ))}
      <button
        onClick={prev}
        className="absolute cursor-pointer rounded-[35px]"
        style={{ left: 16, top: 784, width: 181, height: 48 }}
        aria-label="Back"
      />
      <button
        onClick={next}
        className="absolute cursor-pointer rounded-[40px]"
        style={{ left: 205, top: 784, width: 181, height: 48 }}
        aria-label="Next"
      />
    </div>
  );
}

const MIND = [
  { v: "Anxious often", l: 28, t: 214 },
  { v: "Numb or distant", l: 209, t: 214 },
  { v: "Lonely", l: 28, t: 327 },
  { v: "Faking it", l: 209, t: 328 },
  { v: "Self-doubt", l: 28, t: 443 },
  { v: "Overwhelmed", l: 209, t: 441 },
  { v: "Lost my identity", l: 28, t: 562 },
  { v: "Mostly ok", l: 209, t: 562 },
];

export function MindFeelingsScreen({ data, setData, next, prev }: ScreenProps) {
  return (
    <div className="relative size-full lily-stage">
      <MindScreen />
      <RoleTitle role={data.role} step="mind" />
      <div className="absolute pointer-events-none" data-name="10 2" style={{ left: -49, top: 661, width: 135, height: 135 }}>
        <img src={yellowLilyImg} alt="" className="size-full object-cover" />
      </div>
      {MIND.map((o) => (
        <Hit
          key={o.v}
          l={o.l}
          t={o.t}
          w={167}
          h={98}
          radius={12}
          selected={data.mind.includes(o.v)}
          onClick={() => setData({ mind: toggle(data.mind, o.v) })}
        />
      ))}
      <button
        onClick={prev}
        className="absolute cursor-pointer rounded-[35px]"
        style={{ left: 16, top: 784, width: 181, height: 48 }}
        aria-label="Back"
      />
      <button
        onClick={next}
        className="absolute cursor-pointer rounded-[40px]"
        style={{ left: 205, top: 784, width: 181, height: 48 }}
        aria-label="Next"
      />
    </div>
  );
}

const CONTEXT = [
  "NICU stay",
  "Birth felt difficult",
  "Unexpected delivery",
  "Limited support at home",
  "Returning to work soon",
  "Single parenting",
  "Previous postpartum challenges",
  "Prefer not to share",
];
const CONTEXT_TOPS = [258, 321, 389, 450, 511, 574, 637, 700];

export function ContextScreen2({ data, setData, next, prev }: ScreenProps) {
  return (
    <div className="relative size-full lily-stage">
      <ContextScreen />
      <RoleTitle role={data.role} step="context" />
      {CONTEXT.map((v, i) => (
        <Hit
          key={v}
          l={24.5}
          t={CONTEXT_TOPS[i]}
          w={353}
          h={48}
          radius={30}
          selected={data.context.includes(v)}
          onClick={() => setData({ context: toggle(data.context, v) })}
        />
      ))}
      <button
        onClick={prev}
        className="absolute cursor-pointer rounded-[35px]"
        style={{ left: 16, top: 784, width: 181, height: 48 }}
        aria-label="Back"
      />
      <button
        onClick={next}
        className="absolute cursor-pointer rounded-[40px]"
        style={{ left: 205, top: 784, width: 181, height: 48 }}
        aria-label="Next"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Add Someone — bottom sheet modal                                    */
/* ------------------------------------------------------------------ */

type Relationship = "Partner" | "Parent" | "Friend" | "Sibling" | "Other";

export interface CircleMember {
  id: string;
  name: string;
  relationship: Relationship;
  shareUpdates: boolean;
  phone?: string;
  handle?: string;
  onMantra?: boolean;
  invited?: boolean;
}

const RELS: Relationship[] = ["Partner", "Parent", "Friend", "Sibling", "Other"];

/* mock directory of existing Mantra users (search + match) */
interface MantraUser {
  id: string;
  name: string;
  handle: string;
  bio: string;
  phone: string;
}

const MANTRA_USERS: MantraUser[] = [
  { id: "u1", name: "Maya Chen", handle: "@mayablooms", bio: "8 weeks in · twin mom", phone: "+15551002020" },
  { id: "u2", name: "Priya Nair", handle: "@priyacalm", bio: "Resting & healing", phone: "+15551003030" },
  { id: "u3", name: "Sofia Ramos", handle: "@softsofia", bio: "First trimester of motherhood", phone: "+15551004040" },
  { id: "u4", name: "Hannah Lee", handle: "@hannahgrows", bio: "Doula & gentle friend", phone: "+15551005050" },
  { id: "u5", name: "Amara Okoye", handle: "@amaramoon", bio: "Quiet days, soft nights", phone: "+15551006060" },
  { id: "u6", name: "Jess Taylor", handle: "@jessbreathes", bio: "Here for the hard days", phone: "+15551007070" },
];

const normalizePhone = (s: string) => s.replace(/[^\d]/g, "");

function findUserByPhone(phone: string): MantraUser | null {
  const p = normalizePhone(phone);
  if (p.length < 7) return null;
  return MANTRA_USERS.find((u) => normalizePhone(u.phone).endsWith(p) || p.endsWith(normalizePhone(u.phone))) ?? null;
}

function searchUsers(q: string): MantraUser[] {
  const t = q.trim().toLowerCase().replace(/^@/, "");
  if (!t) return [];
  return MANTRA_USERS.filter(
    (u) => u.name.toLowerCase().includes(t) || u.handle.toLowerCase().replace(/^@/, "").includes(t)
  ).slice(0, 4);
}

/* small relationship icon used in the tagging grid */
function RelIcon({ r, active }: { r: Relationship; active: boolean }) {
  const fg = active ? "#3f5932" : "white";
  const fg2 = active ? "#688B55" : "white";
  return (
    <svg viewBox="0 0 22 22" width="22" height="22" fill="none">
      {r === "Partner" && (
        <>
          <circle cx="7" cy="7" r="3.5" fill={fg} opacity="0.9" />
          <circle cx="15" cy="7" r="3.5" fill={fg} opacity="0.9" />
          <path d="M1 19c0-3.31 2.69-6 6-6h8c3.31 0 6 2.69 6 6" stroke={fg} strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
      {r === "Parent" && (
        <>
          <circle cx="8" cy="6" r="3.5" fill={fg} opacity="0.9" />
          <path d="M2 19c0-3.31 2.69-6 6-6h4" stroke={fg} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="16" cy="14" r="3" fill={fg2} opacity="0.75" />
        </>
      )}
      {r === "Friend" && (
        <>
          <circle cx="11" cy="7" r="4" fill={fg} opacity="0.9" />
          <path d="M3 19c0-4.42 3.58-8 8-8s8 3.58 8 8" stroke={fg} strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
      {r === "Sibling" && (
        <>
          <circle cx="7" cy="6" r="3" fill={fg} opacity="0.9" />
          <circle cx="15" cy="6" r="3" fill={fg2} opacity="0.75" />
          <path d="M1 18c0-3 2.69-5.5 6-5.5s6 2.5 6 5.5" stroke={fg} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M13 18c0-3 2.69-5.5 6-5.5" stroke={fg2} strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
      {r === "Other" && (
        <>
          <circle cx="11" cy="11" r="8" stroke={fg} strokeWidth="1.5" strokeDasharray="2.5 2.5" opacity="0.9" />
          <path d="M11 7.5v7M7.5 11h7" stroke={fg} strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

function AddSomeoneSheet({
  open,
  onClose,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (m: CircleMember) => void;
}) {
  // stage: choose how to connect → tag the relationship → success
  const [stage, setStage] = useState<"input" | "tag" | "success">("input");
  const [tab, setTab] = useState<"invite" | "find">("invite");

  // invite-by-contact fields
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");

  // find-on-mantra fields
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");

  // the person being added once chosen (invite or matched/searched)
  const [pending, setPending] = useState<{
    name: string;
    phone?: string;
    handle?: string;
    onMantra: boolean;
    invited: boolean;
  } | null>(null);

  // tagging stage
  const [rel, setRel] = useState<Relationship>("Partner");
  const [shareUpdates, setShareUpdates] = useState(false);

  // debounce the username search
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 220);
    return () => clearTimeout(t);
  }, [query]);

  const phoneMatch = tab === "invite" ? findUserByPhone(phone) : null;
  const searchResults = searchUsers(debounced);

  const reset = () => {
    setStage("input");
    setTab("invite");
    setPhone("");
    setName("");
    setQuery("");
    setDebounced("");
    setPending(null);
    setRel("Partner");
    setShareUpdates(false);
  };

  const handleClose = () => {
    onClose();
    setTimeout(reset, 400);
  };

  // move a chosen person into the tagging stage
  const choosePerson = (p: { name: string; phone?: string; handle?: string; onMantra: boolean; invited: boolean }) => {
    setPending(p);
    setStage("tag");
  };

  const inviteByPhone = () => {
    const display = name.trim() || phone.trim();
    if (!display) return;
    choosePerson({ name: name.trim() || "Your invite", phone: phone.trim() || undefined, onMantra: false, invited: true });
  };

  const addMantraUser = (u: MantraUser) => {
    choosePerson({ name: u.name, handle: u.handle, phone: u.phone, onMantra: true, invited: false });
  };

  const confirmAdd = () => {
    if (!pending) return;
    onAdd({
      id: `${Date.now()}`,
      name: pending.name,
      relationship: rel,
      shareUpdates,
      phone: pending.phone,
      handle: pending.handle,
      onMantra: pending.onMantra,
      invited: pending.invited,
    });
    setStage("success");
    setTimeout(handleClose, 1800);
  };

  return (
    <AP>
      {open && (
        <motion.div
          key="overlay"
          className="absolute inset-0 z-40 flex items-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleClose}
        >
          {/* dim backdrop */}
          <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />

          {/* sheet */}
          <motion.div
            className="relative z-50 w-full rounded-t-[28px] overflow-hidden"
            style={{ background: "#fffbf6" }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* drag handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="h-[4px] w-[40px] rounded-full bg-[#c9c9c9]" />
            </div>

            <div className="px-[13px] pb-8 pt-1">
              <AP mode="wait">
                {/* ----------------------------------------- SUCCESS */}
                {stage === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-12 gap-3"
                  >
                    <CrayonIcon name="leaf" size={48} />
                    <p
                      className="text-[18px] text-[#3f5932] text-center font-bold"
                      style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
                    >
                      {pending?.invited ? "Invite on its way" : "Added to your circle"}
                    </p>
                    <p
                      className="text-[14px] text-[#688b55] text-center"
                      style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
                    >
                      {pending?.invited
                        ? `We'll gently let ${pending?.name} know you'd love them in your corner.`
                        : `${pending?.name} will be part of your support circle.`}
                    </p>
                  </motion.div>
                ) : stage === "tag" ? (
                  /* ----------------------------------------- TAGGING */
                  <motion.div
                    key="tag"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* chosen person preview */}
                    <div
                      className="rounded-[16px] border border-[#3f5932] p-[13px] mb-4"
                      style={{ background: "#fffbf6" }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-[36px] h-[36px] rounded-full flex-shrink-0" style={{ background: "#D9D9D9" }} />
                        <div className="flex-1 min-w-0">
                          <p
                            className="text-[16px] text-black leading-tight truncate"
                            style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
                          >
                            {pending?.name}
                          </p>
                          <p
                            className="text-[14px] text-[#5c5c5c] truncate"
                            style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
                          >
                            {pending?.onMantra ? `On Mantra · ${pending?.handle}` : pending?.phone ? `Invite via ${pending?.phone}` : "New invite"}
                          </p>
                        </div>
                        {pending?.onMantra && (
                          <span
                            className="inline-flex items-center gap-1 text-[13px] px-2 py-1 rounded-full"
                            style={{ background: "rgba(255,168,202,0.3)", color: "#3f5932", fontFamily: "'Quicksand:Bold', sans-serif" }}
                          >
                            <CrayonIcon name="flower" size={12} /> On Mantra
                          </span>
                        )}
                      </div>

                      {/* relationship selector */}
                      <p
                        className="text-[14px] text-black mt-4 mb-2"
                        style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
                      >
                        They are my...
                      </p>
                      <div className="flex gap-1.5">
                        {RELS.map((r) => (
                          <button
                            key={r}
                            onClick={() => setRel(r)}
                            className="flex-1 flex flex-col items-center justify-end rounded-[8px] pt-2 pb-2 gap-1 transition-all duration-150"
                            style={{
                              background: rel === r ? "rgba(255,168,202,0.25)" : "#3f5932",
                              border: rel === r ? "2px solid #3f5932" : "2px solid transparent",
                            }}
                          >
                            <div className="w-[22px] h-[22px] rounded-sm flex items-center justify-center">
                              <RelIcon r={r} active={rel === r} />
                            </div>
                            <span
                              className="text-[13px] font-normal"
                              style={{
                                color: rel === r ? "#3f5932" : "#fff5eb",
                                fontFamily: "'Quicksand:Regular', sans-serif",
                              }}
                            >
                              {r}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* share toggle */}
                    <div
                      className="flex items-center justify-between rounded-[12px] px-4 py-3 mb-4"
                      style={{ background: "#f0f7e8" }}
                    >
                      <div className="flex-1 pr-3">
                        <p
                          className="text-[13px] text-[#3f5932]"
                          style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
                        >
                          Can they see my daily updates?
                        </p>
                        <p
                          className="text-[13px] text-[#688b55] mt-0.5 leading-snug"
                          style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
                        >
                          You only connect with people you choose. We never share your check-ins or personal reflections.
                        </p>
                      </div>
                      <button
                        role="switch"
                        aria-checked={shareUpdates}
                        onClick={() => setShareUpdates((v) => !v)}
                        className="relative w-[44px] h-[26px] rounded-full flex-shrink-0 transition-colors duration-200"
                        style={{ background: shareUpdates ? "#3f5932" : "#c9c9c9" }}
                      >
                        <motion.div
                          className="absolute top-[3px] w-[20px] h-[20px] rounded-full bg-white shadow"
                          animate={{ x: shareUpdates ? 21 : 3 }}
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      </button>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setStage("input")}
                        className="h-[52px] px-5 rounded-[40px] text-[16px] border border-[#3f5932]"
                        style={{ color: "#3f5932", background: "transparent", fontFamily: "'Quicksand:Bold', sans-serif" }}
                      >
                        Back
                      </button>
                      <button
                        onClick={confirmAdd}
                        className="flex-1 h-[52px] rounded-[40px] text-[16px] font-bold"
                        style={{ background: "#ffa8ca", color: "#3f5932", fontFamily: "'Quicksand:Bold', sans-serif" }}
                      >
                        {pending?.invited ? "Send invite" : "Add to my support circle"}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* ----------------------------------------- INPUT (two tabs) */
                  <motion.div
                    key="input"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* segmented tabs */}
                    <div
                      className="flex p-1 rounded-full mb-4"
                      style={{ background: "#f0f7e8" }}
                    >
                      {([
                        { key: "invite", label: "Invite by contact" },
                        { key: "find", label: "Find on Mantra" },
                      ] as const).map((t) => (
                        <button
                          key={t.key}
                          onClick={() => setTab(t.key)}
                          className="relative flex-1 h-[36px] rounded-full text-[13px]"
                          style={{ fontFamily: "'Quicksand:Bold', sans-serif", color: tab === t.key ? "#3f5932" : "#688b55" }}
                        >
                          {tab === t.key && (
                            <motion.div
                              layoutId="cornerTab"
                              className="absolute inset-0 rounded-full"
                              style={{ background: "#fffbf6", border: "1px solid #3f5932" }}
                              transition={{ type: "spring", stiffness: 400, damping: 32 }}
                            />
                          )}
                          <span className="relative z-10">{t.label}</span>
                        </button>
                      ))}
                    </div>

                    <AP mode="wait">
                      {tab === "invite" ? (
                        <motion.div
                          key="invite"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div
                            className="rounded-[16px] border border-[#3f5932] p-[13px] mb-4"
                            style={{ background: "#fffbf6" }}
                          >
                            <input
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="Enter phone number"
                              className="w-full h-[37px] rounded-[8px] border border-black px-3 text-[14px] text-[#3f5932] outline-none bg-white"
                              style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
                            />
                            <p
                              className="text-[13px] text-[#5c5c5c] mt-1 mb-2 pl-1"
                              style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
                            >
                              Format: +1 555 123 4567
                            </p>
                            <input
                              type="text"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="Name (optional)"
                              className="w-full h-[37px] rounded-[8px] border border-black px-3 text-[14px] text-[#3f5932] outline-none bg-white"
                              style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
                            />

                            {/* match suggestion */}
                            <AP>
                              {phoneMatch && (
                                <motion.div
                                  key="match"
                                  initial={{ opacity: 0, y: 6 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0 }}
                                  className="mt-3 rounded-[12px] p-3"
                                  style={{ background: "rgba(255,168,202,0.18)", border: "1px solid #3f5932" }}
                                >
                                  <p className="inline-flex items-center gap-1 text-[14px] text-[#3f5932] mb-2" style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}>
                                    <CrayonIcon name="flower" size={14} /> We found someone on Mantra
                                  </p>
                                  <div className="flex items-center gap-3">
                                    <div className="w-[32px] h-[32px] rounded-full flex-shrink-0" style={{ background: "#D9D9D9" }} />
                                    <div className="flex-1 min-w-0">
                                      <p className="text-[14px] text-black truncate" style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}>{phoneMatch.name}</p>
                                      <p className="text-[13px] text-[#688b55] truncate" style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}>{phoneMatch.handle} · {phoneMatch.bio}</p>
                                    </div>
                                    <button
                                      onClick={() => addMantraUser(phoneMatch)}
                                      className="h-[32px] px-4 rounded-full text-[14px]"
                                      style={{ background: "#ffa8ca", color: "#3f5932", fontFamily: "'Quicksand:Bold', sans-serif" }}
                                    >
                                      Add
                                    </button>
                                  </div>
                                </motion.div>
                              )}
                            </AP>
                          </div>

                          <button
                            onClick={inviteByPhone}
                            disabled={!phone.trim() && !name.trim()}
                            className="w-full h-[52px] rounded-[40px] text-[16px] font-bold transition-opacity"
                            style={{
                              background: "#ffa8ca",
                              color: "#3f5932",
                              opacity: !phone.trim() && !name.trim() ? 0.45 : 1,
                              fontFamily: "'Quicksand:Bold', sans-serif",
                            }}
                          >
                            {phoneMatch ? "Or invite them anyway" : "Invite to join Mantra"}
                          </button>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="find"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="relative mb-3">
                            <input
                              type="text"
                              value={query}
                              onChange={(e) => setQuery(e.target.value)}
                              placeholder="Search by username or handle"
                              className="w-full h-[44px] rounded-[12px] border border-[#3f5932] pl-10 pr-3 text-[14px] text-[#3f5932] outline-none bg-white"
                              style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
                            />
                            <svg className="absolute left-3 top-1/2 -translate-y-1/2" width="18" height="18" viewBox="0 0 18 18" fill="none">
                              <circle cx="8" cy="8" r="6" stroke="#688b55" strokeWidth="1.6" />
                              <path d="M12.5 12.5L16 16" stroke="#688b55" strokeWidth="1.6" strokeLinecap="round" />
                            </svg>
                          </div>

                          <div className="min-h-[120px]">
                            <AP mode="wait">
                              {debounced.trim() === "" ? (
                                <motion.p
                                  key="hint"
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={{ opacity: 0 }}
                                  className="text-[14px] text-[#5c5c5c] text-center py-8 px-4 leading-snug"
                                  style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
                                >
                                  Gently find your people already here on Mantra.
                                </motion.p>
                              ) : searchResults.length === 0 ? (
                                <motion.div
                                  key="empty"
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={{ opacity: 0 }}
                                  className="text-center py-6 px-3"
                                >
                                  <p className="text-[13px] text-[#3f5932] mb-3" style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}>
                                    No one here by that name yet.
                                  </p>
                                  <button
                                    onClick={() => choosePerson({ name: query.trim(), handle: query.trim().startsWith("@") ? query.trim() : `@${query.trim()}`, onMantra: false, invited: true })}
                                    className="h-[40px] px-5 rounded-full text-[13px]"
                                    style={{ background: "#ffa8ca", color: "#3f5932", fontFamily: "'Quicksand:Bold', sans-serif" }}
                                  >
                                    Invite “{query.trim()}” instead
                                  </button>
                                </motion.div>
                              ) : (
                                <motion.div
                                  key="results"
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={{ opacity: 0 }}
                                  className="flex flex-col gap-2"
                                >
                                  {searchResults.map((u) => (
                                    <motion.div
                                      key={u.id}
                                      initial={{ opacity: 0, y: 6 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="flex items-center gap-3 rounded-[14px] p-3"
                                      style={{ background: "#fffbf6", border: "1px solid #e4e0d8", boxShadow: "0 4px 14px rgba(63,89,50,0.08)" }}
                                    >
                                      <div className="w-[36px] h-[36px] rounded-full flex-shrink-0" style={{ background: "#D9D9D9" }} />
                                      <div className="flex-1 min-w-0">
                                        <p className="text-[14px] text-black truncate" style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}>{u.name}</p>
                                        <p className="text-[13px] text-[#688b55] truncate" style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}>{u.handle} · {u.bio}</p>
                                      </div>
                                      <button
                                        onClick={() => addMantraUser(u)}
                                        className="h-[34px] px-4 rounded-full text-[14px] flex-shrink-0"
                                        style={{ background: "#ffa8ca", color: "#3f5932", fontFamily: "'Quicksand:Bold', sans-serif" }}
                                      >
                                        Add to circle
                                      </button>
                                    </motion.div>
                                  ))}
                                </motion.div>
                              )}
                            </AP>
                          </div>
                        </motion.div>
                      )}
                    </AP>

                    {/* privacy note */}
                    <p
                      className="text-[13px] text-[#688b55] text-center mt-4 px-2 leading-snug"
                      style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
                    >
                      You only connect with people you choose. We never share your check-ins or personal reflections.
                    </p>
                  </motion.div>
                )}
              </AP>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AP>
  );
}

export function CornerScreen2({ data, setData, next, prev }: ScreenProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  // the circle lives in the shared user data, so it survives Back/Next and
  // reaches Home and SOS
  const circle = data.circleMembers ?? [];

  const addMember = (m: CircleMember) => {
    const dupe = circle.find(
      (x) => x.name.toLowerCase() === m.name.toLowerCase() && x.relationship === m.relationship
    );
    if (!dupe) setData({ circleMembers: [...circle, m] });
  };

  return (
    <div className="relative size-full overflow-hidden lily-stage">
      <CornerScreen />
      <RoleTitle role={data.role} step="corner" />

      {/* added member chips — single row below the "Add someone" button */}
      {circle.length > 0 && (
        <div
          className="absolute flex items-center gap-2 overflow-x-auto"
          style={{ left: 32, top: 412, width: 337, height: 32, zIndex: 10, scrollbarWidth: "none" }}
        >
          {circle.map((m) => (
            <div
              key={m.id}
              className="flex items-center gap-1 rounded-full px-3 py-1 text-[14px]"
              style={{
                background: "rgba(255,168,202,0.3)",
                border: "1px solid #3f5932",
                color: "#3f5932",
                fontFamily: "'Quicksand:Bold', sans-serif",
              }}
            >
              {m.onMantra && <CrayonIcon name="flower" size={11} />}
              <span>{m.name}</span>
              <span className="text-[13px] text-[#688b55]">· {m.relationship}{m.invited ? " · invited" : ""}</span>
            </div>
          ))}
        </div>
      )}

      {/* "Add someone" hit target — over the green button in Onboarding5-3 */}
      <button
        onClick={() => setSheetOpen(true)}
        className="absolute cursor-pointer rounded-[16px] z-10"
        style={{ left: 32, top: 360, width: 337, height: 40 }}
        aria-label="Add someone"
      />

      {/* Back */}
      <button
        onClick={prev}
        className="absolute cursor-pointer rounded-[35px] z-10 flex items-center justify-center text-[16px]"
        style={{ left: 16, top: 784, width: 181, height: 48, color: "#3f5932", fontFamily: "'Quicksand:Bold', sans-serif" }}
        aria-label="Back"
      >
        Back
      </button>

      {/* Done */}
      <button
        onClick={next}
        className="absolute cursor-pointer rounded-[40px] z-10"
        style={{ left: 208, top: 784, width: 181, height: 48 }}
        aria-label="Done"
      />

      <AddSomeoneSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onAdd={addMember}
      />
    </div>
  );
}

export function ReadyScreen2({ next }: ScreenProps) {
  return (
    <motion.div
      className="relative size-full lily-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <ReadyScreen />
      <button
        onClick={next}
        className="absolute cursor-pointer rounded-[40px]"
        style={{ left: 55.5, top: 675, width: 291, height: 48 }}
        aria-label="Let's go to your space"
      />
    </motion.div>
  );
}

// ─── appointment helper ───────────────────────────────────────────────────────
export function computeAppointment(appointmentDate?: string) {
  if (!appointmentDate) return null;
  const d = new Date(appointmentDate + "T00:00:00");
  if (isNaN(d.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const daysAway = Math.floor((d.getTime() - today.getTime()) / 86_400_000);
  if (daysAway < 0) return null;
  return {
    doctor: "Dr. Patel",
    clinic: "St. Mary's Women's Clinic",
    time: "10:30 am",
    month: d.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
    day: String(d.getDate()),
    daysAway,
    formatted: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
  };
}
