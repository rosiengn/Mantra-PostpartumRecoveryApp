import image_IMG_3789 from '@/imports/IMG_3789.jpg'
import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Wind, Calendar, Plus, Droplet, ChevronRight, Pill } from "lucide-react";

import svgNavPaths from "../../imports/NavigationBarVerticalItems/svg-737crk72ov";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { SosScreen } from "./SosScreen";
import { BreathExercise } from "./BreathExercise";
import { CheckInFlow } from "./CheckInFlow";
import { InsightsScreen } from "./InsightsScreen";
import { DoctorScreen } from "./DoctorScreen";
import { SupportScreen } from "./SupportScreen";
import { CrayonIcon, type CrayonIconName } from "./CrayonIcon";
import { LilyTransition } from "./LilyTransition";
import { CheckInCelebration } from "./CheckInCelebration";
import { RolePreview } from "./RolePreview";
import { CheckInBouquet } from "./CheckInBouquet";
import { ObservationFlow } from "./ObservationFlow";
import { type Role, roleMeta, HOME_COPY, ROLE_SUGGESTIONS } from "../lib/roles";
import lily from "../../imports/Onboarding/a75e7ad85e260ce38edd0371702ba9f23c6931d0.png";
import avatarImg from "../../imports/HomepageDashboard-1/6c57395c98b80b10decd3d661b40c7b06b835b6d.png";
import lilyBud from "../../imports/image-1.png";
import lilyOpen from "../../imports/image-2.png";
import lilyDroop from "../../imports/image-3.png";
import lilyFull from "../../imports/image-4.png";
import { type UserData, type CircleMember, weeksPostpartum, computeAppointment } from "./screens";
import { localDay, usePersistentState } from "../lib/storage";
import { type CheckInData, buildGlobalState } from "../lib/emotionalState";

const NAV_H = 76;
const BG = "#E0EDC7";
const CARD_GRAD = "linear-gradient(106deg, #fff8e2 0%, #fdeced 100%)";

/* ---- check-in bouquet: unique days with a check-in in the current week ---- */
const WEEK_MAX = 7;
// local calendar day (not UTC), so an evening check-in counts for today
const isoDay = (d: Date) => localDay(d);
function startOfWeek(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  const mondayOffset = (x.getDay() + 6) % 7; // week starts Monday
  x.setDate(x.getDate() - mondayOffset);
  return x;
}
const weekId = (d: Date) => isoDay(startOfWeek(d));
/** the `count` days before today within the current week (never before the week
 *  start). Today is left out so the first real check-in today adds a flower. */
function seedWeekDays(count: number) {
  const today = new Date();
  const ws = startOfWeek(today);
  const out: string[] = [];
  for (let i = 1; i <= count; i++) {
    const dd = new Date(today);
    dd.setDate(today.getDate() - i);
    if (dd < ws) break;
    out.push(isoDay(dd));
  }
  return out.reverse();
}

/* warm sentence by postpartum week range (Section 1) */
function weekSentence(w: number) {
  if (w <= 2) return "You're in an early and tender stage of recovery. Take today one step at a time.";
  if (w <= 6) return "The early weeks can feel all-consuming. It's okay to go at your own pace.";
  if (w <= 12) return "You're finding your way through this, day by day. That's enough.";
  if (w <= 26) return "You've been showing up for yourself and your baby, week by week. That matters.";
  return "Every time you check in, you're choosing to pay attention to yourself.";
}

/* today's lily — reflects the day's check-in condition, paired with a message */
const TODAY_LILY: Record<string, { img: string; msg: string }> = {
  overwhelmed: { img: lilyDroop, msg: "Today felt heavy — and you still showed up. Let yourself rest tonight." },
  stressed: { img: lilyBud, msg: "A tender day. Be as gentle with yourself as you would a dear friend." },
  tired: { img: lilyBud, msg: "Your lily is resting today — and so can you." },
  balanced: { img: lilyOpen, msg: "You're finding your rhythm, quietly blooming day by day." },
  bright: { img: lilyFull, msg: "Look at you bloom. Something lifted today — let yourself feel it." },
};

/* daily nudge by weekday (Section 3) — index 0 = Sunday */
const NUDGES = [
  "A new week starts when you're ready.",
  "You showed up yesterday. That counts.",
  "One check-in at a time. You're doing it.",
  "Halfway through the week. You are enough.",
  "You don't have to feel okay right now. That's allowed.",
  "You made it to Friday. That's real.",
  "Rest is not giving up. Rest is part of healing.",
];

type Tab = "home" | "insights" | "doctor" | "community";

function BottomNav({ active, onSelect }: { active: Tab; onSelect: (t: Tab) => void }) {
  const NAV_BG = "linear-gradient(-0.046deg, rgb(214,153,171) 0.18%, rgb(245,202,212) 296.87%)";

  const items: { id: Tab; label: string; icon: (isActive: boolean) => React.ReactNode }[] = [
    {
      id: "home",
      label: "Home",
      icon: (a) => (
        <svg width="16" height="19" viewBox="0 0 17.5 19.5" fill="none">
          <path d={svgNavPaths.p3487e800} stroke={a ? "#fff" : "#274418"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d={svgNavPaths.p3f41a070} stroke={a ? "#fff" : "#274418"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      id: "insights",
      label: "Insights",
      icon: (a) => (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path clipRule="evenodd" d={svgNavPaths.p3d9e980} fill={a ? "#fff" : "#274418"} fillRule="evenodd"/>
        </svg>
      ),
    },
    {
      id: "doctor",
      label: "Doctor",
      icon: (a) => (
        <svg width="20" height="18" viewBox="0 0 22 20" fill="none">
          <path d={svgNavPaths.p1859a100} stroke={a ? "#fff" : "#274418"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d={svgNavPaths.pece4100} stroke={a ? "#fff" : "#274418"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d={svgNavPaths.p3ca1dd80} stroke={a ? "#fff" : "#274418"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      id: "community",
      label: "Support",
      icon: (a) => (
        <svg width="21" height="18" viewBox="0 0 21.4 18.4" fill="none">
          <path d={svgNavPaths.pbfbdf00} fill={a ? "#fff" : "#274418"} stroke={a ? "#fff" : "#274418"} strokeWidth="0.2"/>
        </svg>
      ),
    },
  ];

  return (
    <div
      className="absolute inset-0 flex items-stretch"
      style={{ backgroundImage: NAV_BG }}
    >
      {items.map(({ id, label, icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => onSelect(id)}
            className="flex-1 flex flex-col items-center gap-[8px] pb-[6px] pt-[15px] relative transition-all"
          >
            {/* active dot indicator */}
            <div className="w-[5px] h-[5px] rounded-full transition-all" style={{ background: isActive ? "#fff" : "transparent" }} />
            {icon(isActive)}
            <p
              className="text-[14px] tracking-[0.5px] leading-[16px]"
              style={{
                fontFamily: "'Lato:Medium', sans-serif",
                color: isActive ? "#fff" : "#274418",
                fontWeight: isActive ? 700 : 500,
              }}
            >
              {label}
            </p>
          </button>
        );
      })}
    </div>
  );
}

export function HomeScreen({
  data,
  checkIn,
  onCheckIn,
}: {
  data: UserData;
  checkIn: CheckInData | null;
  onCheckIn: (c: CheckInData) => void;
}) {
  const [bloom, setBloom] = useState(true);
  const [sheet, setSheet] = useState<null | "checkin" | "observe">(null);
  // lily bloom transition played after a check-in is submitted
  const [transition, setTransition] = useState(false);
  const [overlay, setOverlay] = useState<null | "sos" | "calm">(null);
  // active bottom-nav tab
  const [tab, setTab] = useState<"home" | "insights" | "doctor" | "community">("home");
  // raw emotions recorded in the latest check-in — feeds the Insights radar
  const [emotions, setEmotions] = usePersistentState<string[]>("emotions", []);
  // care-network role: seeded from the onboarding choice, switchable in-app
  const [role, setRole] = usePersistentState<Role>("viewRole", data.role ?? "mother");
  const [showRoles, setShowRoles] = useState(false);

  const name = (data.name || "Maya").trim();
  const weeks = weeksPostpartum(data.birthDate) || 6; // default 6 weeks (Section 1)

  const isMother = role === "mother";
  const rc = HOME_COPY[role]; // role-specific home copy
  const homeAppt = computeAppointment(data.appointmentDate);

  // single shared model — HomeUI = f(globalState)
  const gs = useMemo(
    () =>
      buildGlobalState(
        { name, birthDate: data.birthDate, postpartumWeek: weeks, body: data.body, mind: data.mind },
        checkIn,
      ),
    [name, data.birthDate, weeks, data.body, data.mind, checkIn],
  );

  // check-in bouquet — one flower per unique day checked in during the current
  // week (max 7), deduped so same-day resubmits never add a flower. Resets on a
  // new week. This is a warm record of check-ins only, not a recovery score.
  const [bouquet, setBouquet] = usePersistentState<{ week: string; days: string[] }>("bouquet", () => ({
    week: weekId(new Date()),
    // prototype: start with 3 flowers so the next check-in makes it 4
    days: seedWeekDays(3),
  }));

  // each completed check-in adds one flower for its day; a second check-in on
  // the same day only updates the reading and never adds another flower
  const lastCheckIn = useRef(checkIn);
  useEffect(() => {
    if (!checkIn || checkIn === lastCheckIn.current) return;
    lastCheckIn.current = checkIn;
    const now = new Date();
    const wk = weekId(now);
    const day = isoDay(now);
    setBouquet((prev) => {
      if (prev.week !== wk) return { week: wk, days: [day] }; // new week → new bouquet
      if (prev.days.includes(day)) return prev; // already counted today
      if (prev.days.length >= WEEK_MAX) return prev; // cap at seven flowers
      return { week: wk, days: [...prev.days, day] };
    });
  }, [checkIn]);

  // a bouquet saved in an earlier week shows as empty until the next check-in
  const bouquetCount =
    bouquet.week === weekId(new Date()) ? Math.min(new Set(bouquet.days).size, WEEK_MAX) : 0;

  // 7-check-in celebration — fires once when the bouquet hits WEEK_MAX
  const [showCelebration, setShowCelebration] = useState(false);
  const prevBouquetCount = useRef(bouquetCount);
  useEffect(() => {
    const prev = prevBouquetCount.current;
    prevBouquetCount.current = bouquetCount;
    if (prev < WEEK_MAX && bouquetCount === WEEK_MAX) {
      // Delay until after the lily bloom transition finishes (3 200 ms) + buffer
      const t = setTimeout(() => setShowCelebration(true), 3600);
      return () => clearTimeout(t);
    }
  }, [bouquetCount]);

  // greeting warm line: state-driven once a check-in exists, else week-range copy
  const warmLine = checkIn ? gs.reflection : weekSentence(weeks);
  // role-aware warm line for the sub-heading (non-mother roles use the mother's first name)
  const motherName = (data.name || "Maya").split(" ")[0];
  const roleWarmLine =
    role === "partner"
      ? `${motherName} is in an early and tender stage of recovery.`
      : rc.warm;

  // suggestions: mother uses emotional-state-driven gs.suggestions; other roles use role-specific static set
  const homeSuggestions = isMother ? gs.suggestions : ROLE_SUGGESTIONS[role];

  const nudge = NUDGES[new Date().getDay()];

  // the support circle the user built in onboarding (empty → demo people below)
  const circle: CircleMember[] = data.circleMembers ?? [];
  const firstContact = circle[0]?.name ?? "Abu";

  // context handed to the SOS "write it for me" feature
  const supportContext = {
    name,
    weeks,
    mood: checkIn ? gs.mood : "overwhelmed",
    sleep: !checkIn ? "low" : gs.emotionalState.energy < 0.4 ? "low" : gs.emotionalState.energy < 0.7 ? "okay" : "good",
    body: !checkIn ? "tense" : gs.emotionalState.stress > 0.6 ? "tense" : gs.emotionalState.stress > 0.4 ? "a little tense" : "relaxed",
    recipients: circle.length > 0 ? circle.map((m) => m.name) : ["Abu", "Mom"],
    circle,
  };

  return (
    <div className="absolute inset-0" style={{ background: BG }}>
      {/* Figma background: blurred pink radial glow over sage green */}
      <svg className="absolute inset-0 size-full pointer-events-none" fill="none" preserveAspectRatio="none" viewBox="0 0 402 874" aria-hidden>
        <defs>
          <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1083" id="hs-bg-blur" width="602" x="-100" y="-100">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
            <feGaussianBlur result="effect1" stdDeviation="50" />
          </filter>
          <radialGradient cx="0" cy="0" gradientTransform="translate(201 441.5) rotate(90) scale(441.5 201)" gradientUnits="userSpaceOnUse" id="hs-bg-grad" r="1">
            <stop stopColor="#FFA0B9" stopOpacity="0.38" />
            <stop offset="0.595737" stopColor="#FEE0E8" stopOpacity="0.22" />
            <stop offset="1" stopColor="#FEE0E8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="201" cy="441.5" fill="url(#hs-bg-grad)" filter="url(#hs-bg-blur)" rx="201" ry="441.5" />
      </svg>
      <div className="absolute inset-0 overflow-y-auto overflow-x-hidden">
        {tab === "insights" && (
          <InsightsScreen emotions={emotions} hasCheckIn={!!checkIn} gs={gs} role={role} onSwitchRole={() => setShowRoles(true)} />
        )}
        {tab === "doctor" && (
          <DoctorScreen gs={gs} role={role} data={data} onGetSupport={() => setOverlay("sos")} />
        )}
        {tab === "community" && <SupportScreen role={role} onSwitchRole={() => setShowRoles(true)} />}
        {tab === "home" && (
        <motion.div
          className="relative w-[402px] px-6 pt-[64px] pb-[150px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* ============================== ROLE INDICATOR — care-network lens */}
          <RoleChip role={role} onOpen={() => setShowRoles(true)} />

          {/* ============================== SECTION 1 — greeting */}
          <div className="flex items-start justify-between">
            <div className="flex-1 pl-[0px] pr-[15px] py-[0px]">
              <p
                className="text-[14px] uppercase tracking-[0.14px]"
                style={{ fontFamily: "'Lato:Medium', sans-serif", color: "#6b7549" }}
              >
                {rc.eyebrow(name, weeks)}
              </p>
              <h1
                className="mt-1.5 text-[24px] leading-[28px] text-[#1f1f1f]"
                style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
              >
                {rc.heading}
              </h1>
            </div>
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx5b3VuZyUyMHdvbWFuJTIwc21pbGluZyUyMHBvcnRyYWl0JTIwaGVhZHNob3R8ZW58MXx8fHwxNzg2NTczMzczfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Your profile"
              className="h-[52px] w-[52px] flex-shrink-0 rounded-full border-[1.5px] border-[#ffa8ca] object-cover mx-[3px] mt-[0px]"
            />
          </div>
          {/* warm line — full width, below the greeting row */}
          <AnimatePresence mode="wait">
            <motion.p
              key={isMother ? warmLine : roleWarmLine}
              className="mt-2 w-full text-[14px] leading-[20px] text-[#4f4f4f]"
              style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              {isMother ? warmLine : roleWarmLine}
            </motion.p>
          </AnimatePresence>

          {/* ============================== SECTION 2 — check-in bouquet */}
          <div
            className="mt-8 rounded-[20px] px-[16px] pt-[20px] pb-[16px]"
            style={{ backgroundImage: CARD_GRAD, boxShadow: "0px 2px 14px 0px rgba(71,22,22,0.14), 0px 1px 3px rgba(71,22,22,0.08)" }}
          >
            <h2
              className="text-[18px] leading-[22px] text-[#2a3e1c]"
              style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
            >
              Your week in bloom
            </h2>
            <p
              className="mt-1 text-[14px] leading-[20px] text-[#5c6747]"
              style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
            >
              Each check-in adds a flower.
            </p>
            <div className="mt-2">
              <CheckInBouquet count={bouquetCount} />
            </div>
          </div>

          {/* ============================== SECTION 3 — daily nudge */}
          

          {/* ============================== SECTION 4 — check-in CTA */}
          <motion.button
            onClick={() => (isMother ? setSheet("checkin") : setSheet("observe"))}
            className="mt-4 h-[56px] w-full rounded-[14px] text-[16px] text-[#2d4422] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3f5932] focus-visible:ring-offset-2"
            style={{ background: "#ff92bc", fontFamily: "'Quicksand:Bold', sans-serif", boxShadow: "0px 4px 18px rgba(255,140,175,0.45)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {checkIn ? "Update today's check-in" : rc.cta}
          </motion.button>

          {/* ============================== SECTION 5 — quick access cards */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            {/* Calm mode */}
            <QuickCard
              icon={<Wind size={24} color="#3f5932" />}
              label="Calm mode"
              onClick={() => setOverlay("calm")}
            />
            {/* Appointment */}
            <QuickCard
              icon={<Calendar size={24} color="#3f5932" />}
              label="Next appointment"
              sublabel={homeAppt ? `${homeAppt.month} ${homeAppt.day}` : undefined}
            />
            {/* Support — full width */}
            <button
              onClick={() => setOverlay("sos")}
              className="col-span-2 flex min-h-[44px] items-center gap-3 rounded-[12px] px-4 py-3 text-left active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3f5932] focus-visible:ring-offset-2"
              style={{ background: "#f7fbf2", border: "1.5px solid #8ec47a", boxShadow: "0 1px 6px rgba(63,89,50,0.08)" }}
            >
              {circle.length > 0 ? (
                <InitialsAvatar name={firstContact} size={36} />
              ) : (
                <img
                  src="https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtYW4lMjBwb3J0cmFpdCUyMHByb2ZpbGV8ZW58MXx8fHwxNzgxNjM5NTcwfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Abu"
                  className="h-9 w-9 shrink-0 rounded-full object-cover"
                />
              )}
              <div className="flex-1 min-w-0">
                <p className="text-[14px] text-[#3a5228]" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}>
                  {firstContact} is here
                </p>
                <p className="text-[12px] text-[#5c7248]" style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}>
                  Reach out for support
                </p>
              </div>
              <ChevronRight size={18} color="#5c7248" aria-hidden />
            </button>
          </div>

          {/* ============================== SECTION 6 — your circle */}
          <SectionTitle>Your circle</SectionTitle>
          <div className="flex gap-2">
            {circle.length > 0 ? (
              // the people added during onboarding (first two shown)
              circle.slice(0, 2).map((m) => (
                <CircleCard
                  key={m.id}
                  name={m.name}
                  status={`${m.relationship}${m.onMantra ? " · on Mantra" : m.invited ? " · invited" : ""}`}
                />
              ))
            ) : (
              <>
                <CircleCard name="Abu" status="Checked in 2h ago" avatarSrc="https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtYW4lMjBwb3J0cmFpdCUyMHByb2ZpbGV8ZW58MXx8fHwxNzgxNjM5NTcwfDA&ixlib=rb-4.1.0&q=80&w=1080" />
                <CircleCard name="Mom" status="Hasn't seen your update" avatarSrc="https://images.unsplash.com/photo-1629540266304-fff9c67b7660?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWRkbGUlMjBhZ2VkJTIwd29tYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3ODE2Mzk3MDN8MA&ixlib=rb-4.1.0&q=80&w=1080" />
              </>
            )}
            <AddCircleCard />
          </div>

          {/* ============================== SECTION 6 — gentle reminder */}
          <div
            className="rounded-[16px] p-4 my-[16px]"
            style={{ backgroundImage: "linear-gradient(104.95deg, #f0e4ff 0%, #fdeced 100%)", boxShadow: "0px 2px 12px rgba(71,22,22,0.11)" }}
          >
            <p className="text-[16px] text-black" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", letterSpacing: "0.16px" }}>
              Gentle reminder
            </p>

            <div className="mt-3 flex items-center gap-3 rounded-[8px] border border-[#cba9df] bg-[#fdfbf7] p-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ffeef4]">
                <Pill size={16} color="#ffa8ca" />
              </div>
              <div className="flex-1">
                <p className="text-[14px] text-[#4f4f4f]" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", letterSpacing: "0.14px" }}>
                  Magnesium
                </p>
                <p className="text-[14px] text-[#4f4f4f]" style={{ fontFamily: "'Quicksand:Light', sans-serif", letterSpacing: "0.14px" }}>
                  1 tablet
                </p>
              </div>
              <span className="text-[14px] text-[#8257b3]" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", letterSpacing: "0.14px" }}>
                7:00 p.m
              </span>
              {/* purple on-state toggle */}
              <label className="relative flex h-[19px] w-[35px] shrink-0 cursor-pointer items-center rounded-full bg-[#cdbfe0] transition-colors duration-200 has-[:checked]:bg-[#8257b3]">
                <input type="checkbox" defaultChecked className="peer sr-only" />
                <span className="absolute left-[2px] transition-transform duration-200 ease-out peer-checked:translate-x-[16px]">
                  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="white">
                      <circle cx="12" cy="6" r="4.4" />
                      <circle cx="17.7" cy="10.1" r="4.4" />
                      <circle cx="15.5" cy="16.8" r="4.4" />
                      <circle cx="8.5" cy="16.8" r="4.4" />
                      <circle cx="6.3" cy="10.1" r="4.4" />
                    </g>
                    <circle cx="12" cy="11.5" r="3.3" fill="#8257b3" />
                  </svg>
                </span>
              </label>
            </div>
          </div>

          {/* ============================== SECTION 7 — "I need support now" CTA */}
          <button
            onClick={() => setOverlay("sos")}
            className="mt-6 flex min-h-[44px] w-full items-center gap-3 rounded-[16px] p-3 text-left active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c0507e] focus-visible:ring-offset-2"
            style={{
              backgroundImage: "linear-gradient(103deg, rgb(250,226,222) 0%, rgb(253,244,237) 100%)",
              border: "1.5px solid #ff8db0",
              boxShadow: "0px 1px 6.3px 0px rgba(87,0,0,0.18)",
            }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
              <Droplet size={20} color="#ff5e8f" fill="#ffd6e4" />
            </div>
            <div className="flex-1">
              <p className="text-[16px] text-black" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}>
                {rc.supportTitle}
              </p>
              <p className="text-[14px] text-[#4f4f4f]" style={{ fontFamily: "'Roboto:Regular', sans-serif" }}>
                {rc.supportSub}
              </p>
            </div>
            <ChevronRight size={26} color="#3f5932" />
          </button>

          {/* ============================== SECTION 6 — what might help today */}
          <SectionTitle>{rc.helpTitle}</SectionTitle>
          <div className="flex gap-2">
            {(() => {
              const EMOJI_ICON: Record<string, CrayonIconName> = {
                "🌬️": "breath",   "💧": "droplet",  "🛏️": "rest",
                "📓": "thought",  "🫶": "handshake", "🍵": "teacup",
                "💬": "message",  "🛒": "checklist", "📞": "phone",
                "💌": "message",  "🍱": "plate",     "👁️": "neutral",
                "☕": "teacup",   "❤️": "heart",     "🌸": "flower",
                "🌳": "walk",    "🧘": "stretch",
              };
              return homeSuggestions.slice(0, 4).map((h, i) => {
                const iconName = EMOJI_ICON[h.icon];
                return (
                  <motion.button
                    key={`${role}-${h.label}`}
                    className="flex flex-1 flex-col items-center justify-center gap-1 rounded-[8px] px-2 py-3 min-h-[80px]"
                    style={{ background: "#f7fbf2", border: "1.5px solid #8ec47a", boxShadow: "0 1px 5px rgba(63,89,50,0.07)" }}
                    aria-label={h.label}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut", delay: i * 0.05 }}
                  >
                    {iconName
                      ? <CrayonIcon name={iconName === "thought" ? "checklist" : iconName} size={26} />
                      : <CrayonIcon name="leaf" size={26} />
                    }
                    <span
                      className="text-center text-[13px] leading-tight text-[#2a3e1c]"
                      style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}
                    >
                      {h.label}
                    </span>
                    {h.sub && (
                      <span
                        className="text-center text-[12px] leading-none text-[#4a5a38]"
                        style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
                      >
                        {h.sub}
                      </span>
                    )}
                  </motion.button>
                );
              });
            })()}
          </div>

          {/* community card (kept) */}
          <div
            className="mt-6 rounded-[16px] p-4"
            style={{ backgroundImage: "linear-gradient(103deg, #ffe3b0 0%, #fff8f5 100%)", boxShadow: "0px 2px 14px rgba(71,22,22,0.13)", border: "1px solid rgba(255,180,100,0.30)" }}
          >
            <p className="text-[16px] text-black" style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}>
              You&rsquo;re not alone in this
            </p>
            <p className="mt-1 text-[14px] italic text-[#5b5b5b]" style={{ fontFamily: "'Lato:Italic', sans-serif" }}>
              &ldquo;I felt exactly like this at week 3...&rdquo;
            </p>
            <button
              className="mt-3 w-full rounded-[40px] py-2.5 text-[16px] text-[#2d4422] active:scale-[0.98]"
              style={{ background: "#ff92bc", boxShadow: "0 3px 12px rgba(255,140,175,0.38)", fontFamily: "'Quicksand:Bold', sans-serif" }}
            >
              Read similar stories
            </button>
          </div>
        </motion.div>
        )}
      </div>

      {/* scroll fade — indicates scrollability above the nav */}
      <div
        className="pointer-events-none absolute left-0 right-0 z-10"
        style={{ bottom: NAV_H, height: 56, background: `linear-gradient(180deg, rgba(226,236,201,0), ${BG})` }}
      />

      {/* sticky bottom navigation */}
      <div
        className="absolute left-0 right-0 bottom-0 z-20"
        style={{
          height: NAV_H + 20,
          paddingBottom: 20,
          backgroundImage:
            "linear-gradient(-0.0457895deg, rgb(214, 153, 171) 0.18206%, rgb(245, 202, 212) 296.87%)",
        }}
      >
        <BottomNav active={tab} onSelect={setTab} />
      </div>

      {/* bloom entrance animation */}
      <AnimatePresence>
        {bloom && (
          <motion.div
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            onAnimationComplete={() => setBloom(false)}
            style={{ background: "rgba(226,236,201,0.6)", backdropFilter: "blur(2px)" }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -40, opacity: 0 }}
              animate={{ scale: 1.1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 12 }}
            >
              <ImageWithFallback src={lily} alt="Lily blooming" className="size-[200px] object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* daily check-in flow (full screen, 4 steps) */}
      <AnimatePresence>
        {sheet === "checkin" && (
          <CheckInFlow
            weeks={weeks}
            onComplete={(c, emo, dest) => {
              // commit the check-in and switch to the destination screen FIRST,
              // then play the transition on top of it — so when the overlay
              // fades out it reveals the correct screen (not the reflection).
              onCheckIn(c);
              setEmotions(emo);
              setSheet(null);
              setTab(dest === "insights" ? "insights" : "home");
              setTransition(true);
            }}
            onCancel={() => setSheet(null)}
          />
        )}
      </AnimatePresence>

      {/* condensed observation flow for non-mother roles */}
      <AnimatePresence>
        {sheet === "observe" && role !== "mother" && (
          <ObservationFlow
            role={role}
            subjectName={name}
            onDone={() => setSheet(null)}
          />
        )}
      </AnimatePresence>

      {/* lily bloom transition — plays over the destination screen */}
      <AnimatePresence>
        {transition && <LilyTransition onDone={() => setTransition(false)} />}
      </AnimatePresence>

      {/* 7-check-in milestone celebration */}
      <AnimatePresence>
        {showCelebration && (
          <CheckInCelebration onDone={() => setShowCelebration(false)} />
        )}
      </AnimatePresence>

      {/* care-network role preview — switch the relationship lens */}
      <AnimatePresence>
        {showRoles && (
          <RolePreview
            current={role}
            onSelect={(r) => {
              setRole(r);
              setShowRoles(false);
              setTab("home");
            }}
            onClose={() => setShowRoles(false)}
          />
        )}
      </AnimatePresence>

      {/* SOS support flow */}
      <AnimatePresence>
        {overlay === "sos" && (
          <SosScreen onClose={() => setOverlay(null)} context={supportContext} />
        )}
      </AnimatePresence>

      {/* Calm Mode — breathing exercise */}
      <AnimatePresence>
        {overlay === "calm" && (
          <BreathExercise
            onHome={() => setOverlay(null)}
            onTalk={() => setOverlay("sos")}
            onBack={() => setOverlay(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------- subcomponents */

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="mb-2 mt-6 text-[17px]"
      style={{ fontFamily: "'Quicksand:Bold', sans-serif", color: "#2a3e1c", letterSpacing: "0.1px" }}
    >{children}</p>
  );
}

/* persistent care-network role indicator — tap to switch the relationship lens */
function RoleChip({ role, onOpen }: { role: Role; onOpen: () => void }) {
  const m = roleMeta(role);
  return (
    <button
      onClick={onOpen}
      className="mb-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 active:scale-95"
      style={{ background: `${m.accent}42`, border: `1.5px solid ${m.accent}`, boxShadow: `0 1px 6px ${m.accent}30` }}
      aria-label={`Viewing as ${m.label}. Tap to switch role.`}
    >
      <span className="text-[14px] leading-none">{m.emoji}</span>
      <span className="text-[13px] leading-none" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#3f5932" }}>
        Viewing as: {m.label}
      </span>
      <span className="text-[12px] leading-none" style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: "#6b7549" }}>
        · Switch
      </span>
    </button>
  );
}


function QuickCard({
  icon,
  label,
  sublabel,
  onClick,
}: {
  icon?: React.ReactNode;
  label: string;
  sublabel?: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex min-h-[44px] flex-col items-center justify-center gap-1.5 rounded-[12px] px-3 py-[14px] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3f5932] focus-visible:ring-offset-2"
      style={{ background: "#f7fbf2", border: "1.5px solid #8ec47a", boxShadow: "0 1px 6px rgba(63,89,50,0.08)" }}
    >
      <div className="flex h-6 w-6 items-center justify-center">{icon}</div>
      <span
        className="text-center text-[13px] leading-tight text-[#3a5228]"
        style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
      >
        {label}
      </span>
      {sublabel && (
        <span
          className="text-center text-[12px] leading-tight text-[#5c7248]"
          style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
        >
          {sublabel}
        </span>
      )}
    </button>
  );
}

/* initials bubble for circle members, who have no photo */
function InitialsAvatar({ name, size }: { name: string; size: number }) {
  const initials =
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join("") || "?";
  return (
    <span
      aria-hidden
      className="flex shrink-0 items-center justify-center rounded-full"
      style={{
        width: size,
        height: size,
        background: "#ffd6e4",
        color: "#3f5932",
        fontSize: Math.round(size * 0.38),
        fontFamily: "'Quicksand:Bold', sans-serif",
      }}
    >
      {initials}
    </span>
  );
}

function CircleCard({ name, status, avatarSrc }: { name: string; status: string; avatarSrc?: string }) {
  return (
    <div className="flex-1 min-w-0 rounded-[8px] p-2" style={{ background: "#edf5e6", border: "1px solid #b2d49e" }}>
      {avatarSrc ? (
        <img src={avatarSrc} alt={`${name} profile`} className="h-[32px] w-[32px] rounded-full object-cover" />
      ) : (
        <InitialsAvatar name={name} size={32} />
      )}
      <p className="mt-2 truncate text-[14px] text-[#1f3318]" style={{ fontFamily: "'Roboto:Regular', sans-serif" }}>
        {name}
      </p>
      <p className="mt-0.5 text-[14px] leading-[16px] text-[#5b5b5b]" style={{ fontFamily: "'Roboto:Regular', sans-serif" }}>
        {status}
      </p>
    </div>
  );
}

function AddCircleCard() {
  return (
    <button className="flex flex-1 flex-col items-center justify-center gap-1 rounded-[8px] border border-dashed border-[#5b5b5b] py-4 active:scale-[0.97]">
      <Plus size={22} color="#5b5b5b" />
      <span className="text-[14px] text-[#5b5b5b]" style={{ fontFamily: "'Roboto:Regular', sans-serif" }}>
        Add
      </span>
    </button>
  );
}

