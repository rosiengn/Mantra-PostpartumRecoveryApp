/**
 * Unified global state for Mantra.
 *
 * A single shared data model that turns the user profile + onboarding answers +
 * the latest daily check-in into one coherent emotional reading. Every reactive
 * piece of the home screen is rendered as `HomeUI = f(globalState)` — greeting,
 * reflection line, recovery narrative, suggestions, support CTA and the lily.
 */

export interface CheckInData {
  /** 0 = depleted, 1 = energised */
  energy: number;
  /** 0 = calm, 1 = highly stressed */
  stress: number;
  /** 0 = self-contained, 1 = really needs support */
  support: number;
}

export type Mood = "bright" | "balanced" | "tired" | "stressed" | "overwhelmed";
export type MotionState = "float" | "sway" | "breathe" | "droop";
export type ColorTone = "bright" | "warm" | "soft" | "muted";
export type Trend = "rising" | "steady" | "dipping";

export interface Suggestion {
  icon: string;
  label: string;
  sub?: string;
}

export interface LilyVisual {
  scale: number;
  rotate: number;
  y: number;
  filter: string;
  opacity: number;
}

export interface GlobalState {
  user: { name: string; postpartumWeek: number; birthDate: string };
  emotionalState: {
    stress: number;
    energy: number;
    calm: number;
    overwhelm: number;
    clarity: number;
    socialNeed: number;
  };
  lilyState: {
    bloomLevel: number; // 0..1 openness
    motionState: MotionState;
    colorTone: ColorTone;
    petalOpen: number; // 0..1
    visual: LilyVisual; // resolved transform/filter for rendering
  };
  supportState: {
    supportNeedLevel: number;
    lastCheckIn: string | null;
    activeAlert: boolean;
  };
  insightState: {
    trend: Trend;
    stability: number;
    consistencyDays: number;
  };
  // derived presentation (still pure functions of the state above)
  mood: Mood;
  reflection: string;
  recoveryLine: string;
  suggestions: Suggestion[];
}

const clamp = (n: number) => Math.max(0, Math.min(1, n));

/* feeling → signal mapping (labels come from the onboarding screens) */
const STRESS_FEELINGS = new Set([
  "Pain or soreness",
  "Unrecognisable",
  "Random tears",
  "Wired, can't rest",
  "Heart racing",
  "Anxious often",
  "Numb or distant",
  "Self-doubt",
  "Overwhelmed",
  "Lost my identity",
  "Faking it",
]);
const DRAIN_FEELINGS = new Set([
  "Deep exhausted",
  "Skipping meals",
  "Wired, can't rest",
  "Random tears",
]);
const SUPPORT_FEELINGS = new Set([
  "Lonely",
  "Faking it",
  "Numb or distant",
  "Lost my identity",
]);
const POSITIVE_FEELINGS = new Set(["Holding up okay", "Mostly ok"]);

const REFLECTION: Record<Mood, string> = {
  overwhelmed: "You've been carrying a lot — gently, today is enough.",
  stressed: "Your body seems like it needs a slower day today.",
  tired: "Your body seems like it needs a slower day today.",
  bright: "There's a lightness in you today — let yourself feel it.",
  balanced: "You're finding your rhythm — steady and kind to yourself.",
};

const RECOVERY_LINE: Record<Mood, string> = {
  overwhelmed: "Even on the heavy days, you keep showing up.",
  stressed: "You've been carrying so much, so tenderly.",
  tired: "Resting is part of how you're healing.",
  bright: "You've been showing up for yourself consistently.",
  balanced: "You've been showing up for yourself consistently.",
};

const SUGGESTIONS = {
  stress: [
    { icon: "🌬️", label: "Breathe", sub: "2 min" },
    { icon: "🤫", label: "Less noise" },
    { icon: "🛏️", label: "Rest" },
    { icon: "🍵", label: "Warm tea" },
  ],
  lowEnergy: [
    { icon: "💧", label: "Hydrate" },
    { icon: "🚶", label: "Light walk" },
    { icon: "⏸️", label: "Pause tasks" },
    { icon: "🛏️", label: "Rest" },
  ],
  balanced: [
    { icon: "🌳", label: "Step outside" },
    { icon: "📓", label: "Reflect" },
    { icon: "🧘", label: "Gentle stretch" },
    { icon: "💧", label: "Drink water" },
  ],
} satisfies Record<string, Suggestion[]>;

const TONE_FILTER: Record<ColorTone, string> = {
  bright: "saturate(1.14) brightness(1.04) hue-rotate(-4deg)",
  warm: "saturate(1) brightness(1)",
  soft: "saturate(0.9) brightness(0.98) hue-rotate(4deg)",
  muted: "saturate(0.72) brightness(0.95) blur(0.4px)",
};

export function buildGlobalState(
  profile: {
    name: string;
    birthDate: string;
    postpartumWeek: number;
    body: string[];
    mind: string[];
  },
  checkIn: CheckInData | null,
): GlobalState {
  const all = [...profile.body, ...profile.mind];
  const count = (set: Set<string>) => all.filter((f) => set.has(f)).length;

  const stressCount = count(STRESS_FEELINGS);
  const drainCount = count(DRAIN_FEELINGS);
  const supportCount = count(SUPPORT_FEELINGS);
  const positiveCount = count(POSITIVE_FEELINGS);

  // baseline reading from onboarding
  let stress = clamp(stressCount / 4 - positiveCount * 0.2);
  let energy = clamp(1 - drainCount / 3 + positiveCount * 0.15);
  let socialNeed = clamp(supportCount / 3);

  // the daily check-in is the most recent truth — weight it heavily
  if (checkIn) {
    stress = clamp(stress * 0.3 + checkIn.stress * 0.7);
    energy = clamp(energy * 0.3 + checkIn.energy * 0.7);
    socialNeed = clamp(socialNeed * 0.3 + checkIn.support * 0.7);
  }

  // the six emotional dimensions
  const calm = clamp(1 - stress);
  const overwhelm = clamp(stress * 0.6 + (1 - energy) * 0.25 + socialNeed * 0.25);
  const clarity = clamp((energy + calm) / 2 - overwhelm * 0.3);

  let mood: Mood;
  if (overwhelm > 0.6 || stress > 0.6) mood = "overwhelmed";
  else if (stress > 0.42) mood = "stressed";
  else if (energy < 0.4) mood = "tired";
  else if (stress < 0.25 && energy > 0.65) mood = "bright";
  else mood = "balanced";

  // reflection follows the explicit thresholds, then falls back to mood
  const reflection =
    overwhelm > 0.6
      ? "You've been carrying a lot — gently, today is enough."
      : stress > 0.6
        ? "Your body seems like it needs a slower day today."
        : REFLECTION[mood];

  // lily state derived from mood / emotional reading
  const bloomLevel =
    mood === "bright"
      ? 1
      : mood === "balanced"
        ? 0.72
        : mood === "tired" || mood === "stressed"
          ? 0.46
          : 0.26;
  const motionState: MotionState =
    mood === "bright"
      ? "float"
      : mood === "balanced"
        ? "sway"
        : mood === "overwhelmed"
          ? "droop"
          : "breathe";
  const colorTone: ColorTone =
    bloomLevel >= 0.9 ? "bright" : bloomLevel >= 0.7 ? "warm" : bloomLevel >= 0.4 ? "soft" : "muted";

  const visual: LilyVisual = {
    scale: 0.6 + bloomLevel * 0.42,
    rotate: motionState === "droop" ? -12 : motionState === "breathe" ? -5 : -2,
    y: motionState === "droop" ? 9 : motionState === "breathe" ? 4 : 1,
    filter: TONE_FILTER[colorTone],
    opacity: 0.84 + bloomLevel * 0.16,
  };

  const suggestions =
    stress > 0.5 ? SUGGESTIONS.stress : energy < 0.42 ? SUGGESTIONS.lowEnergy : SUGGESTIONS.balanced;

  const stability = clamp(1 - overwhelm);
  const trend: Trend = energy - stress > 0.15 ? "rising" : stress - energy > 0.15 ? "dipping" : "steady";

  return {
    user: { name: profile.name, postpartumWeek: profile.postpartumWeek, birthDate: profile.birthDate },
    emotionalState: { stress, energy, calm, overwhelm, clarity, socialNeed },
    lilyState: { bloomLevel, motionState, colorTone, petalOpen: bloomLevel, visual },
    supportState: {
      supportNeedLevel: socialNeed,
      lastCheckIn: checkIn ? "just now" : null,
      activeAlert: socialNeed > 0.65,
    },
    insightState: { trend, stability, consistencyDays: checkIn ? 6 : 5 },
    mood,
    reflection,
    recoveryLine: RECOVERY_LINE[mood],
    suggestions,
  };
}
