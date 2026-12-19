import image_IMG_3789 from '@/imports/IMG_3789.jpg'
import React, { useMemo, useState } from "react";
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
import { RolePreview } from "./RolePreview";
import { ObservationFlow } from "./ObservationFlow";
import { type Role, roleMeta, HOME_COPY, ROLE_SUGGESTIONS } from "../lib/roles";
import lily from "../../imports/Onboarding/a75e7ad85e260ce38edd0371702ba9f23c6931d0.png";
import avatarImg from "../../imports/HomepageDashboard-1/6c57395c98b80b10decd3d661b40c7b06b835b6d.png";

const ROLE_AVATARS: Record<string, string> = {
  mother:  avatarImg,
  partner: "https://images.unsplash.com/photo-1600603406200-5b2a104684ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
  friend:  "https://images.unsplash.com/photo-1512503680075-3d32d864212a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
  parent:  "https://images.unsplash.com/photo-1498757581981-8ddb3c0b9b07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
};
import lilyBud from "../../imports/image-1.png";
import lilyOpen from "../../imports/image-2.png";
import lilyDroop from "../../imports/image-3.png";
import lilyFull from "../../imports/image-4.png";
import { type UserData, weeksPostpartum } from "./screens";
import { type CheckInData, buildGlobalState } from "../lib/emotionalState";

const NAV_H = 76;
const BG = "#e2ecc9";
const CARD_GRAD = "linear-gradient(106deg, #fff8e2 0%, #fdeced 100%)";

/* warm sentence by postpartum week range (Section 1) */
function weekSentence(w: number) {
  if (w <= 2) return "The hardest days are still ahead — you are already doing it.";
  if (w <= 6) return "This is one of the hardest stretches. You are not alone in feeling this way.";
  if (w <= 12) return "You are past the first wave. Keep going.";
  if (w <= 26) return "Half a year of showing up for yourself and your baby. That matters.";
  return "Every day you check in is a day you chose yourself.";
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
  "You don't have to feel okay to keep going.",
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
  const [emotions, setEmotions] = useState<string[]>([]);
  // care-network role: seeded from the onboarding choice, switchable in-app
  const [role, setRole] = useState<Role>(data.role ?? "mother");
  const [showRoles, setShowRoles] = useState(false);

  const name = (data.name || "Maya").trim();
  const weeks = weeksPostpartum(data.birthDate) || 6; // default 6 weeks (Section 1)

  const isMother = role === "mother";
  const rc = HOME_COPY[role]; // role-specific home copy

  // single shared model — HomeUI = f(globalState)
  const gs = useMemo(
    () =>
      buildGlobalState(
        { name, birthDate: data.birthDate, postpartumWeek: weeks, body: data.body, mind: data.mind },
        checkIn,
      ),
    [name, data.birthDate, weeks, data.body, data.mind, checkIn],
  );

  // greeting warm line: state-driven once a check-in exists, else week-range copy
  const warmLine = checkIn ? gs.reflection : weekSentence(weeks);

  // recovery card values (defaults to 72% before any check-in)
  const wellness = checkIn
    ? Math.round(
        ((gs.emotionalState.energy + gs.emotionalState.calm + gs.emotionalState.clarity) / 3) * 100,
      )
    : 72;
  const checkInsCount = gs.insightState.consistencyDays;
  const trendWord =
    gs.insightState.trend === "rising" ? "lifting" : gs.insightState.trend === "dipping" ? "tender" : "steady";
  const trendIcon: CrayonIconName =
    gs.insightState.trend === "rising" ? "sun" : gs.insightState.trend === "dipping" ? "rain" : "cloudy";

  // suggestions: mother uses emotional-state-driven gs.suggestions; other roles use role-specific static set
  const homeSuggestions = isMother ? gs.suggestions : ROLE_SUGGESTIONS[role];

  const nudge = NUDGES[new Date().getDay()];

  // context handed to the SOS "write it for me" feature
  const supportContext = {
    name,
    weeks,
    mood: checkIn ? gs.mood : "overwhelmed",
    sleep: !checkIn ? "low" : gs.emotionalState.energy < 0.4 ? "low" : gs.emotionalState.energy < 0.7 ? "okay" : "good",
    body: !checkIn ? "tense" : gs.emotionalState.stress > 0.6 ? "tense" : gs.emotionalState.stress > 0.4 ? "a little tense" : "relaxed",
    recipients: ["Abu", "Mom"],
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
            <stop stopColor="#FFA0B9" />
            <stop offset="0.595737" stopColor="#FEE0E8" stopOpacity="0.8" />
            <stop offset="1" stopColor="#FEE0E8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="201" cy="441.5" fill="url(#hs-bg-grad)" filter="url(#hs-bg-blur)" rx="201" ry="441.5" />
      </svg>
      <div className="absolute inset-0 overflow-y-auto overflow-x-hidden">
        {tab === "insights" && (
          <InsightsScreen emotions={emotions} hasCheckIn={!!checkIn} gs={gs} role={role} onSwitchRole={() => setShowRoles(true)} />
        )}
        {tab === "doctor" && <DoctorScreen gs={gs} role={role} />}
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
                style={{ fontFamily: "'Lato:Medium', sans-serif", color: "#6b7a4a" }}
              >
                {rc.eyebrow(name, weeks)}
              </p>
              <h1
                className="mt-1.5 text-[24px] leading-[28px] text-[#1f1f1f]"
                style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
              >
                {rc.heading}
              </h1>
              <AnimatePresence mode="wait">
                <motion.p
                  key={isMother ? warmLine : rc.warm}
                  className="mt-2 text-[14px] leading-[20px] text-[#4f4f4f]"
                  style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  {isMother ? warmLine : rc.warm}
                </motion.p>
              </AnimatePresence>
            </div>
            <img
              src={ROLE_AVATARS[data.role] ?? avatarImg}
              alt="Your profile"
              className="h-[52px] w-[52px] flex-shrink-0 rounded-full border-[1.5px] border-[#ffa8ca] mx-[10px] my-[30px] object-cover"
            />
          </div>

          {/* ============================== SECTION 2 — recovery ring card */}
          <div
            className="mt-8 rounded-[20px] px-[16px] py-[28px]"
            style={{ backgroundImage: CARD_GRAD, boxShadow: "0px 2px 14px 0px rgba(71,22,22,0.14), 0px 1px 3px rgba(71,22,22,0.08)" }}
          >
            <div className="flex items-center gap-3">
              <RecoveryRing percent={wellness} />
              <div className="flex-1 flex flex-col gap-2.5">
                <p
                  className="text-[15px] leading-[20px] text-black"
                  style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
                >
                  {rc.recoveryTitle}
                </p>
                <div className="flex gap-2">
                  <div className="flex-1 flex flex-col items-center justify-center rounded-[10px] py-3.5 gap-1" style={{ background: "#cee5c5" }}>
                    <span className="text-[20px] leading-none text-[#2d4422]" style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}>
                      {checkInsCount}
                    </span>
                    <span className="text-[13px] text-[#3f5932]" style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}>
                      check-ins
                    </span>
                  </div>
                  <div className="flex-1 flex flex-col items-center justify-center rounded-[10px] py-3.5 gap-1.5" style={{ background: "#ffa8ca" }}>
                    <CrayonIcon name={trendIcon} size={22} color="#7a3055" />
                    <span className="text-[13px] leading-none text-[#7a3055]" style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}>
                      Mood: {trendWord}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ============================== SECTION 3 — daily nudge */}
          

          {/* ============================== SECTION 4 — check-in CTA → today's lily */}
          <AnimatePresence mode="wait">
            {checkIn ? (
              <motion.button
                key="todays-lily"
                onClick={() => (isMother ? setSheet("checkin") : setSheet("observe"))}
                className="mt-4 flex w-full flex-col items-center gap-2 rounded-[16px] px-4 py-4 backdrop-blur-md"
                style={{ background: "rgba(255,252,245,0.70)", border: "1.5px solid rgba(255,255,255,0.75)", boxShadow: "0px 2px 12px rgba(71,22,22,0.10)" }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                aria-label="Today's lily — tap to update your check-in"
              >
                {/* animated lily — entrance scale-in, then a gentle continuous sway */}
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <motion.div
                    animate={{ y: [0, -5, 0], rotate: [0, 1.5, 0, -1.5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="relative flex items-center justify-center">
                      <div
                        className="pointer-events-none absolute h-[150px] w-[150px] rounded-full"
                        style={{
                          background:
                            "radial-gradient(closest-side, rgba(255,168,202,0.45), rgba(255,168,202,0) 70%)",
                          filter: "blur(8px)",
                        }}
                      />
                      <ImageWithFallback
                        src={TODAY_LILY[gs.mood].img}
                        alt="Your lily today"
                        className="relative h-[126px] w-[126px] object-contain"
                      />
                    </div>
                  </motion.div>
                </motion.div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={gs.mood}
                    className="max-w-[300px] text-center text-[14px] leading-[20px] text-[#3f5932]"
                    style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  >
                    {TODAY_LILY[gs.mood].msg}
                  </motion.p>
                </AnimatePresence>
              </motion.button>
            ) : (
              <motion.button
                key="checkin-cta"
                onClick={() => (isMother ? setSheet("checkin") : setSheet("observe"))}
                className="mt-4 h-[56px] w-full rounded-[14px] text-[16px] text-[#2d4422] active:scale-[0.98]"
                style={{ background: "#ff92bc", fontFamily: "'Quicksand:Bold', sans-serif", boxShadow: "0px 4px 18px rgba(255,140,175,0.45)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                {rc.cta}
              </motion.button>
            )}
          </AnimatePresence>

          {/* ============================== SECTION 5 — quick access cards */}
          <div className="mt-4 flex items-stretch gap-2">
            <QuickCard
              icon={<Wind size={24} color="#3f5932" />}
              label="Need a moment?"
              onClick={() => setOverlay("calm")}
            />
            <QuickCard icon={<Calendar size={24} color="#3f5932" />} label="Next appointment" />
            <QuickCard
              avatar="https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtYW4lMjBwb3J0cmFpdCUyMHByb2ZpbGV8ZW58MXx8fHwxNzgxNjM5NTcwfDA&ixlib=rb-4.1.0&q=80&w=1080"
              label="Abu is here"
              onClick={() => setOverlay("sos")}
            />
          </div>

          {/* ============================== SECTION 6 — your circle */}
          <SectionTitle>Your circle</SectionTitle>
          <div className="flex gap-2">
            <CircleCard name="Abu" status="Checked in 2h ago" avatarSrc="https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtYW4lMjBwb3J0cmFpdCUyMHByb2ZpbGV8ZW58MXx8fHwxNzgxNjM5NTcwfDA&ixlib=rb-4.1.0&q=80&w=1080" />
            <CircleCard name="Mom" status="Hasn't seen your update" avatarSrc="https://images.unsplash.com/photo-1629540266304-fff9c67b7660?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWRkbGUlMjBhZ2VkJTIwd29tYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3ODE2Mzk3MDN8MA&ixlib=rb-4.1.0&q=80&w=1080" />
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
            className="mt-6 flex w-full items-center gap-3 rounded-[16px] p-3 text-left active:scale-[0.99]"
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
                    style={{ background: "#f4f9ec", border: "1.5px solid #8ec47a", boxShadow: "0 1px 5px rgba(63,89,50,0.07)" }}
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
                      className="text-center text-[13px] leading-tight text-[#2d4422]"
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
      style={{ fontFamily: "'Quicksand:Bold', sans-serif", color: "#2d4422", letterSpacing: "0.1px" }}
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
      <span className="text-[12px] leading-none" style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: "#6b7a4a" }}>
        · Switch
      </span>
    </button>
  );
}

/* animated wellness ring (Section 2): solid arc draws from top, clockwise,
   0 → value over 1.2s ease-in-out. */
function RecoveryRing({ percent }: { percent: number }) {
  const r = 36;
  const c = 2 * Math.PI * r;
  const pct = percent / 100;
  return (
    <div className="relative h-[88px] w-[88px] flex-shrink-0">
      <svg width="88" height="88" viewBox="0 0 88 88">
        {/* track: soft gray, full circle, 20% opacity */}
        <circle cx="44" cy="44" r={r} fill="none" stroke="rgba(125,125,125,0.2)" strokeWidth="8" />
        {/* fill: dark green, drawn clockwise from 12 o'clock */}
        <motion.circle
          cx="44"
          cy="44"
          r={r}
          fill="none"
          stroke="#3f5932"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - pct) }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          transform="rotate(-90 44 44)"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="leading-none text-black text-[16px]" style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}>
          {percent}%
        </span>
        <span className="mt-0.5 text-[#5b5b5b] text-[11px]" style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}>
          your week
        </span>
      </div>
    </div>
  );
}

function QuickCard({
  icon,
  avatar,
  label,
  onClick,
}: {
  icon?: React.ReactNode;
  avatar?: string;
  label: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex flex-1 flex-col items-center gap-1.5 rounded-[12px] p-[14px] active:scale-[0.97]"
      style={{ background: "#f4f9ec", border: "1.5px solid #8ec47a", boxShadow: "0 1px 6px rgba(63,89,50,0.08)" }}
    >
      {avatar ? (
        <img src={avatar} alt="" className="h-9 w-9 rounded-full object-cover" />
      ) : (
        <div className="flex h-6 w-6 items-center justify-center">{icon}</div>
      )}
      <span
        className="text-center text-[13px] leading-tight text-[#3a5228]"
        style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
      >
        {label}
      </span>
    </button>
  );
}

function CircleCard({ name, status, avatarSrc }: { name: string; status: string; avatarSrc: string }) {
  return (
    <div className="flex-1 rounded-[8px] p-2" style={{ background: "#f4f9ec", border: "1px solid #b2d49e" }}>
      <img src={avatarSrc} alt={`${name} profile`} className="h-[32px] w-[32px] rounded-full object-cover" />
      <p className="mt-2 text-[14px] text-[#2d4422]" style={{ fontFamily: "'Roboto:Regular', sans-serif" }}>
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

