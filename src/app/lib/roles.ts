/**
 * Role-preview system for Mantra.
 *
 * Mantra is a *care network*, not a single-user app. The same screens can be
 * viewed through four relationship lenses. Switching role never changes the
 * layout, navigation, or visual system — only the copy, emotional framing, and
 * the primary action adapt. "mother" is the real user; the other three are
 * simulation lenses for people supporting her.
 */

import type { CrayonIconName } from "../components/CrayonIcon";

export type Role = "mother" | "partner" | "parent" | "friend";

export interface RoleMeta {
  id: Role;
  emoji: string;
  /** crayon icon used on the role cards (matches the app's icon system) */
  icon: CrayonIconName;
  label: string;
  /** card description on the selection screen */
  blurb: string;
  /** how the emotional tone differs */
  tone: string;
  /** preview hint — what they'll see in the app */
  preview: string;
  /** soft accent colour for the role */
  accent: string;
}

export const ROLES: RoleMeta[] = [
  {
    id: "mother",
    emoji: "🪷",
    icon: "flower",
    label: "Mother",
    blurb: "Track your healing, mood, and body — day by day.",
    tone: "Gentle, personal, restorative",
    preview: "Full check-in, body & mood tracking, your living lily.",
    accent: "#ffa8ca",
  },
  {
    id: "partner",
    emoji: "🤍",
    icon: "heart",
    label: "Partner",
    blurb: "Help support someone you love through check-ins and gentle updates.",
    tone: "Supportive, practical, present",
    preview: "See how she's doing and simple ways to help.",
    accent: "#8aa6d8",
  },
  {
    id: "parent",
    emoji: "🌿",
    icon: "leaf",
    label: "Parent",
    blurb: "Stay gently reassured that your daughter is being cared for.",
    tone: "Reassuring, calm, informational",
    preview: "Care updates and reassurance at a glance.",
    accent: "#e8b04a",
  },
  {
    id: "friend",
    emoji: "🫶",
    icon: "handshake",
    label: "Friend",
    blurb: "Know when a kind message might mean the most.",
    tone: "Warm, light, encouraging",
    preview: "Gentle nudges to reach out and check in.",
    accent: "#7cc0a0",
  },
];

export function roleMeta(role: Role): RoleMeta {
  return ROLES.find((r) => r.id === role) ?? ROLES[0];
}

export interface RoleHomeCopy {
  eyebrow: (subject: string, weeks: number) => string;
  heading: string;
  warm: string;
  /** primary call-to-action label (non-mother roles open the outreach flow) */
  cta: string;
  recoveryTitle: string;
  helpTitle: string;
  /** the "I need support now" banner */
  supportTitle: string;
  supportSub: string;
}

/** `subject` is the mother's name as seen by the viewer. */
export const HOME_COPY: Record<Role, RoleHomeCopy> = {
  mother: {
    eyebrow: (s, w) => `You're ${w} weeks postpartum, ${s}.`,
    heading: "How are you healing today?",
    warm: "",
    cta: "Start today's check-in",
    recoveryTitle: "Your recovery is in motion",
    helpTitle: "What might help today",
    supportTitle: "I need support now",
    supportSub: "Tap for immediate help",
  },
  partner: {
    eyebrow: (s, w) => `${s} is ${w} weeks postpartum`,
    heading: "How is she doing today?",
    warm: "Small gestures help more than you know.",
    cta: "Send a gentle note",
    recoveryTitle: "Her recovery is in motion",
    helpTitle: "Ways to support her",
    supportTitle: "Be there for her now",
    supportSub: "Send a message or offer a hand",
  },
  parent: {
    eyebrow: (s, w) => `${s} is ${w} weeks postpartum`,
    heading: "Your daughter is being supported today",
    warm: "She's checking in and caring for herself.",
    cta: "Send your love",
    recoveryTitle: "Her recovery is in motion",
    helpTitle: "Staying close",
    supportTitle: "Send a little reassurance",
    supportSub: "Let her know you're thinking of her",
  },
  friend: {
    eyebrow: (s, w) => `${s} is ${w} weeks postpartum`,
    heading: "She might need a message from you today",
    warm: "A short hello can brighten a hard day.",
    cta: "Reach out to her",
    recoveryTitle: "How she's been lately",
    helpTitle: "Ways to reach out",
    supportTitle: "Check in on her now",
    supportSub: "A kind word goes a long way",
  },
};

export const INSIGHTS_COPY: Record<Role, { title: string; sub: string }> = {
  mother: { title: "Your Weekly Snapshot", sub: "A reflection of your mind, body, and heart this week." },
  partner: { title: "How she's been this week", sub: "A gentle overview so you know how to help." },
  parent: { title: "Her week at a glance", sub: "Reassurance that she's being cared for." },
  friend: { title: "How she's doing lately", sub: "A light read so you know when to reach out." },
};

/**
 * Per-role onboarding copy. Same six steps, same UI, same number of options —
 * only wording and emotional framing change. Mother is the original (self-
 * perspective); Partner/Parent/Friend each look at her from a different
 * relational stance: practical-supportive, calm-reassuring, warm-outreach.
 */
export interface OnboardingStepCopy {
  /** primary question heading */
  title: string;
  /** italic sub/helper line (or "" if none) */
  sub: string;
  /** secondary prompt under the title (e.g. "Pick all that feel true") */
  prompt?: string;
}

export interface OnboardingCopy {
  nameQ: OnboardingStepCopy;
  dateQ: OnboardingStepCopy;
  birthType: OnboardingStepCopy;
  body: OnboardingStepCopy;
  mind: OnboardingStepCopy;
  context: OnboardingStepCopy;
  corner: OnboardingStepCopy;
}

export const ONBOARDING_COPY: Record<Role, OnboardingCopy> = {
  mother: {
    nameQ:     { title: "What's your name?",                        sub: "Let's start with you." },
    dateQ:     { title: "When did you give birth?",                 sub: "So we can meet you where you are." },
    birthType: { title: "How did you bring your baby into the world?", sub: "" },
    body:      { title: "How is your body right now?",              sub: "This helps us understand your recovery patterns.", prompt: "Pick all that feel true" },
    mind:      { title: "And in your mind right now?",              sub: "This helps us understand your emotional patterns.", prompt: "Pick all that feel true" },
    context:   { title: "Anything else you want Mantra to know?",   sub: "Share only what feels helpful. You can skip this or update it later." },
    corner:    { title: "Who's in your corner?",                    sub: "They see only what you choose to share." },
  },
  partner: {
    nameQ:     { title: "What's her name?",                         sub: "Let's start with her." },
    dateQ:     { title: "When did she give birth?",                 sub: "So you can show up where she is in recovery." },
    birthType: { title: "How did she bring your baby into the world?", sub: "" },
    body:      { title: "How is her body — from what you've noticed?", sub: "This helps you understand how to support her.", prompt: "Pick all that seem true" },
    mind:      { title: "And how does her mind seem today?",        sub: "This helps you read what she may not say out loud.", prompt: "Pick all that seem true" },
    context:   { title: "Anything else Mantra should know about her?", sub: "Share only what feels helpful. You can skip this or update it later." },
    corner:    { title: "Who else is in her corner?",               sub: "They see only what she chooses to share." },
  },
  parent: {
    nameQ:     { title: "What's her name?",                         sub: "Let's start with your daughter." },
    dateQ:     { title: "When did she give birth?",                 sub: "So you can stay informed about her recovery." },
    birthType: { title: "How did she bring her baby into the world?", sub: "" },
    body:      { title: "How is she doing physically?",             sub: "This helps you stay informed about her wellbeing.", prompt: "Pick all that apply" },
    mind:      { title: "How does she seem emotionally?",           sub: "Gentle awareness — never to fix, only to understand.", prompt: "Pick all that apply" },
    context:   { title: "Anything Mantra should keep in mind about her?", sub: "Share only what feels helpful. You can update it later." },
    corner:    { title: "Who else is supporting her?",              sub: "They see only what she chooses to share." },
  },
  friend: {
    nameQ:     { title: "What's her name?",                         sub: "Let's start with your friend." },
    dateQ:     { title: "When did she give birth?",                 sub: "So you know when a kind word may matter most." },
    birthType: { title: "How did she bring her baby into the world?", sub: "" },
    body:      { title: "How has she been physically, from what you know?", sub: "This helps you show up for her in a meaningful way.", prompt: "Pick anything you've noticed" },
    mind:      { title: "And how has she seemed emotionally?",      sub: "A light read so you know when to reach out.", prompt: "Pick anything you've noticed" },
    context:   { title: "Anything else worth knowing about her?",   sub: "Share only what feels helpful. You can update it later." },
    corner:    { title: "Who else is checking in on her?",          sub: "They see only what she chooses to share." },
  },
};

export const SUPPORT_COPY: Record<Role, { sub: string }> = {
  mother: { sub: "You're not alone in this journey" },
  partner: { sub: "Show up for her, one small thing at a time" },
  parent: { sub: "Gentle ways to stay close and reassured" },
  friend: { sub: "Little check-ins that mean a lot" },
};

/* ─── Role-specific home screen suggestion cards ─────────────────────────── */
export interface Suggestion {
  icon: string;
  label: string;
  sub?: string;
}
export const ROLE_SUGGESTIONS: Record<Role, Suggestion[]> = {
  mother: [
    { icon: "🌬️", label: "Breathe", sub: "2 min" },
    { icon: "💧", label: "Hydrate" },
    { icon: "🛏️", label: "Rest" },
    { icon: "📓", label: "Reflect" },
  ],
  partner: [
    { icon: "🫶", label: "Hold space", sub: "just be present" },
    { icon: "🍵", label: "Make her tea" },
    { icon: "💬", label: "Ask, don't fix" },
    { icon: "🛒", label: "Handle a task", sub: "she doesn't have to" },
  ],
  parent: [
    { icon: "📞", label: "Call her today" },
    { icon: "💌", label: "Send a note" },
    { icon: "🍱", label: "Offer a meal" },
    { icon: "👁️", label: "Just check in" },
  ],
  friend: [
    { icon: "💬", label: "Send a voice note" },
    { icon: "☕", label: "Invite for coffee" },
    { icon: "❤️", label: "React to her post" },
    { icon: "🌸", label: "Drop a surprise" },
  ],
};

/* ─── Doctor tab access level per role ───────────────────────────────────── */
export type DoctorAccess = "full" | "summary" | "overview" | "none";
export const DOCTOR_ACCESS: Record<Role, DoctorAccess> = {
  mother:  "full",     // full doctor brief, patterns, questions, export
  partner: "summary",  // appointment + metrics summary (no personal brief)
  parent:  "overview", // high-level wellbeing only
  friend:  "none",     // no medical data — outreach suggestions instead
};

/* ─── Insights trend interpretation copy per role ────────────────────────── */
export const INSIGHTS_TREND_COPY: Record<Role, {
  sleep: string; energy: string; stress: string; pattern: string;
}> = {
  mother: {
    sleep:   "Your sleep quality",
    energy:  "Your energy levels",
    stress:  "Your stress levels",
    pattern: "This pattern is tracked for your next appointment",
  },
  partner: {
    sleep:   "Her sleep quality",
    energy:  "Her energy signals",
    stress:  "Her stress signals",
    pattern: "This can help you know the best time to offer support",
  },
  parent: {
    sleep:   "Her rest & recovery",
    energy:  "Her overall energy",
    stress:  "Her emotional load",
    pattern: "A gentle picture of how she's progressing",
  },
  friend: {
    sleep:   "How rested she's been",
    energy:  "How much she has in the tank",
    stress:  "Signs she may need a friend",
    pattern: "Reach out when the numbers dip — it matters",
  },
};

/* ─── Observation flow (condensed check-in for non-mother roles) ─────────── */
export interface ObservationQ {
  id: string;
  question: string;
  sub: string;
  options: { v: string; emoji: string }[];
}
export const OBSERVATION_QUESTIONS: Record<Exclude<Role, "mother">, ObservationQ[]> = {
  partner: [
    {
      id: "mood",
      question: "How does she seem today?",
      sub: "Go with your gut — no right answer.",
      options: [
        { v: "Struggling", emoji: "🌧️" },
        { v: "A little low", emoji: "☁️" },
        { v: "Up and down", emoji: "🌤️" },
        { v: "Doing okay", emoji: "🌤️" },
        { v: "Brighter today", emoji: "☀️" },
      ],
    },
    {
      id: "need",
      question: "What does she seem to need most?",
      sub: "Trust what you've noticed.",
      options: [
        { v: "Someone to listen", emoji: "👂" },
        { v: "Practical help", emoji: "🤲" },
        { v: "Rest & space", emoji: "🛌" },
        { v: "A laugh or distraction", emoji: "😊" },
      ],
    },
  ],
  parent: [
    {
      id: "mood",
      question: "Would you like an update on how she's doing?",
      sub: "This helps Mantra keep you gently informed.",
      options: [
        { v: "She seems to be struggling", emoji: "💙" },
        { v: "She's having a mixed time", emoji: "🤍" },
        { v: "She seems okay overall", emoji: "💚" },
        { v: "She seems to be doing well", emoji: "💛" },
      ],
    },
  ],
  friend: [
    {
      id: "mood",
      question: "Do you want help checking in on her today?",
      sub: "A small gesture can mean the world.",
      options: [
        { v: "She seems to need it", emoji: "🌧️" },
        { v: "Not sure — just want to be ready", emoji: "☁️" },
        { v: "She seems okay today", emoji: "🌤️" },
      ],
    },
  ],
};
