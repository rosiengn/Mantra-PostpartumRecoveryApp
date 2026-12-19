import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Calendar,
  BarChart3,
  HelpCircle,
  FileText,
  Download,
  Share2,
  Plus,
  Heart,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import type { GlobalState } from "../lib/emotionalState";
import { type UserData, computeAppointment } from "./screens";
import { type Role, DOCTOR_ACCESS, ROLE_SUGGESTIONS, roleMeta } from "../lib/roles";

type ApptInfo = ReturnType<typeof computeAppointment>;

// ─── shared colours (matches InsightsScreen / Mantra system) ─────────────────
const SAGE = "#778538";
const SAGE_LIGHT = "#6f7a3c";
const SAGE_BG = "#f4f6ee";
const BLUSH = "#ffa8ca";
const CREAM = "#fffaf2";
const GREEN_TEXT = "#3f5932";
const CARD_SHADOW = "0 2px 12px rgba(119,133,56,0.12)";


const CHECKIN_HIGHLIGHTS = [
  { text: "Anxiety present — 4th time this week", source: "from emotion check-in" },
  { text: "Mixed mood", source: "from mood picker" },
  { text: "Chest & belly tension noted", source: "from body map" },
];

// patterns — averages over the tracked window (out of 5)
const SUMMARY_METRICS = [
  { label: "Mood", value: 3.4, tone: SAGE },
  { label: "Anxiety", value: 2.9, tone: "#c87da0" },
  { label: "Energy", value: 2.3, tone: "#c08040" },
  { label: "Sleep", value: 2.0, tone: "#7a8bc0" },
  { label: "Pain", value: 1.6, tone: "#cf7474" },
];

const HARD_MOMENTS = [
  { text: "Triggered breathe exercise, felt better after", date: "Jun 7" },
  { text: "Reached out to Abu", date: "Jun 4" },
  { text: "High anxiety, used grounding, still struggled", date: "May 30" },
];

const COMMON_FEELINGS = ["Anxious often", "Running on empty", "Lonely", "Overwhelmed", "Self-doubt"];

const PATTERN_INSIGHT =
  "Hard moments cluster between 10 pm – 3 am. Sleep is consistently your lowest score. These two may be connected.";

// ─── question model — selections flow through to the brief ────────────────────
interface QuestionItem {
  id: string;
  text: string;
  source: string;
  checked: boolean;
}

const INITIAL_QUESTIONS: QuestionItem[] = [
  { id: "q1", text: "Is my anxiety level within normal postpartum range?", source: "from mood check-ins", checked: true },
  { id: "q2", text: "Could my night anxiety be linked to sleep disruption?", source: "from hard moment log", checked: true },
  { id: "q3", text: "Are there non-medication options for postpartum anxiety?", source: "from hard moment log", checked: true },
  { id: "q4", text: "When should I expect my energy to start returning?", source: "commonly asked", checked: false },
  { id: "q5", text: "My body still feels unfamiliar — is this normal?", source: "from body check-ins", checked: true },
];

// ─── sub-screen header (mirrors InsightsScreen.SubHeader) ─────────────────────
function SubHeader({ title, subtitle, onBack }: { title: string; subtitle?: string; onBack: () => void }) {
  return (
    <div className="px-4 pt-[60px] pb-3 sticky top-0 z-10 backdrop-blur-md" style={{ background: "rgba(244,246,238,0.55)" }}>
      <div className="flex items-center gap-2">
        <button
          onClick={onBack}
          className="w-8 h-8 rounded-full flex items-center justify-center active:scale-95 transition-transform"
          style={{ background: "rgba(119,133,56,0.12)" }}
          aria-label="Back"
        >
          <ChevronLeft size={18} style={{ color: SAGE }} />
        </button>
        <h2 className="text-[22px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#2a3a0a" }}>
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="mt-1 ml-10 text-[14px]" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#5c6747" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ─── pill button (pink Next-style, matches onboarding) ────────────────────────
function PrimaryButton({
  children,
  onClick,
  icon,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  icon?: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full h-[48px] rounded-[40px] flex items-center justify-center gap-2 text-[16px] active:scale-[0.98] transition-transform"
      style={{ background: BLUSH, color: GREEN_TEXT, fontFamily: "'Quicksand:Bold',sans-serif" }}
    >
      {icon}
      {children}
    </button>
  );
}

// ─── appointment card (overview + partner/parent views) ───────────────────────
function AppointmentCard({ appt }: { appt: ApptInfo }) {
  if (!appt) {
    return (
      <div
        className="rounded-[18px] p-4"
        style={{ background: "linear-gradient(120deg, #fff2f7 0%, #ffe0ec 100%)", boxShadow: "0 2px 12px rgba(255,168,202,0.28)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="shrink-0 w-[64px] h-[64px] rounded-[16px] flex items-center justify-center"
            style={{ background: "linear-gradient(160deg, #c9c9c9 0%, #a0a0a0 100%)" }}
          >
            <Calendar size={28} color="rgba(255,255,255,0.8)" />
          </div>
          <div className="flex-1">
            <p className="text-[16px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#2a3a0a" }}>
              No appointment scheduled
            </p>
            <p className="text-[13px] mt-1" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#5b5b5b" }}>
              Add one to prepare your brief
            </p>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div
      className="rounded-[18px] p-4"
      style={{ background: "linear-gradient(120deg, #fff2f7 0%, #ffe0ec 100%)", boxShadow: "0 2px 12px rgba(255,168,202,0.28)" }}
    >
      <div className="flex items-center gap-3">
        <div
          className="shrink-0 w-[64px] h-[64px] rounded-[16px] flex flex-col items-center justify-center"
          style={{ background: "linear-gradient(160deg, #8aba5a 0%, #4f7a28 100%)" }}
        >
          <span className="text-[13px] tracking-[1px]" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: "rgba(255,255,255,0.85)" }}>
            {appt.month}
          </span>
          <span className="text-[24px] leading-none mt-0.5" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#fff" }}>
            {appt.day}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[16px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#2a3a0a" }}>
            {appt.doctor}
          </p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <p className="text-[14px] truncate" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#5b5b5b" }}>
              {appt.clinic}
            </p>
            <span className="w-1 h-1 rounded-full shrink-0" style={{ background: "#c9c9c9" }} />
            <p className="text-[14px] shrink-0" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#5b5b5b" }}>
              {appt.time}
            </p>
          </div>
          <span
            className="inline-flex items-center mt-2 rounded-full px-2.5 py-1 text-[13px]"
            style={{ background: "rgba(255,168,202,0.22)", color: "#b25b7f", fontFamily: "'Quicksand:SemiBold',sans-serif" }}
          >
            {appt.daysAway} {appt.daysAway === 1 ? "day" : "days"} away
          </span>
        </div>
      </div>
      <button
        className="mt-3 w-full h-[40px] rounded-[40px] flex items-center justify-center gap-2 text-[13px] active:scale-[0.98] transition-transform"
        style={{ border: `1.5px solid ${BLUSH}`, color: "#b25b7f", background: "transparent", fontFamily: "'Quicksand:SemiBold',sans-serif" }}
      >
        <MessageCircle size={15} />
        Message {appt.doctor}
      </button>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════ OVERVIEW ════
function OverviewScreen({
  onNavigate,
  name,
  appt,
}: {
  onNavigate: (s: DoctorSubScreen) => void;
  name: string;
  appt: ApptInfo;
}) {
  const navCards: { id: DoctorSubScreen; icon: React.ReactNode; title: string; sub: string }[] = [
    {
      id: "patterns",
      icon: <BarChart3 size={20} color="#fff" />,
      title: "Your patterns",
      sub: "18 days of mood, body & moments",
    },
    {
      id: "questions",
      icon: <HelpCircle size={20} color="#fff" />,
      title: "Your questions",
      sub: "Suggested + your own",
    },
    {
      id: "brief",
      icon: <FileText size={20} color="#fff" />,
      title: "Preview & share brief",
      sub: `PDF summary for ${appt?.doctor ?? "your doctor"}`,
    },
  ];

  return (
    <div className="px-4 pb-6 space-y-4">
      {/* header */}
      <div className="pt-[60px]">
        <h1 className="text-[26px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#2a3a0a" }}>
          Doctor
        </h1>
        <p className="mt-1 text-[14px]" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#5c6747" }}>
          Prepare for your appointments with tracked insights
        </p>
      </div>

      {/* next appointment card */}
      <AppointmentCard appt={appt} />

      {/* navigation cards */}
      <div className="space-y-2.5">
        {navCards.map(({ id, icon, title, sub }) => (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            className="w-full rounded-[16px] flex items-center gap-3 p-3 text-left active:scale-[0.98] transition-transform"
            style={{ background: CREAM, boxShadow: CARD_SHADOW }}
          >
            <div
              className="shrink-0 w-10 h-10 rounded-[12px] flex items-center justify-center"
              style={{ background: `linear-gradient(150deg, ${SAGE_LIGHT} 0%, ${SAGE} 100%)` }}
            >
              {icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[14px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#2a3a0a" }}>
                {title}
              </p>
              <p className="text-[13px] mt-0.5" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#6b7549" }}>
                {sub}
              </p>
            </div>
            <ChevronRight size={18} style={{ color: SAGE_LIGHT }} />
          </button>
        ))}
      </div>

      {/* added from daily check-in */}
      <div className="rounded-[16px] p-4" style={{ background: SAGE_BG, border: "1px solid rgba(119,133,56,0.18)" }}>
        <p
          className="text-[13px] uppercase tracking-[0.6px] mb-3"
          style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: SAGE_LIGHT }}
        >
          Added from daily check-in
        </p>
        <div className="space-y-3">
          {CHECKIN_HIGHLIGHTS.map((h) => (
            <div key={h.text} className="flex items-start gap-2.5">
              <span className="mt-1.5 w-2 h-2 rounded-full shrink-0" style={{ background: BLUSH }} />
              <div>
                <p className="text-[14px] leading-snug" style={{ fontFamily: "'Quicksand:Medium',sans-serif", color: "#2a3a0a" }}>
                  {h.text}
                </p>
                <p className="text-[13px] mt-0.5" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#6b7549" }}>
                  {h.source}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* message your care team */}
      <button
        className="w-full rounded-[16px] flex items-center gap-3 p-3.5 text-left active:scale-[0.98] transition-transform"
        style={{ background: "linear-gradient(120deg, #fff2f7 0%, #ffe0ec 100%)", boxShadow: "0 2px 12px rgba(255,168,202,0.28)" }}
      >
        <div
          className="shrink-0 w-10 h-10 rounded-[12px] flex items-center justify-center"
          style={{ background: "linear-gradient(150deg, #ffa8ca 0%, #e06699 100%)" }}
        >
          <MessageCircle size={18} color="#fff" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[14px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#2a3a0a" }}>
            Message your care team
          </p>
          <p className="text-[13px] mt-0.5" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#b07d92" }}>
            Send a non-urgent note before your visit
          </p>
        </div>
        <ChevronRight size={18} style={{ color: "#e08bb0" }} />
      </button>

      {/* gentle safety / escalation note */}
      <div
        className="rounded-[16px] p-3.5"
        style={{ background: "#fff5f8", border: "1.5px solid #ffd0e0" }}
      >
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#ffe3ee" }}>
            <Heart size={15} color="#e06a93" fill="#ffc4da" />
          </div>
          <div className="flex-1">
            <p className="text-[14px]" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: "#9c4d6e" }}>
              Something feel urgent, {name}?
            </p>
            <p className="text-[13px] mt-0.5 leading-snug" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#b07d92" }}>
              You don't have to wait for your appointment. Reach out to your provider or a support line any time.
            </p>
          </div>
        </div>
        <button
          className="mt-3 w-full h-[40px] rounded-[40px] flex items-center justify-center gap-2 text-[13px] active:scale-[0.98] transition-transform"
          style={{ background: "linear-gradient(150deg, #ffa8ca 0%, #e06699 100%)", color: "#fff", fontFamily: "'Quicksand:SemiBold',sans-serif" }}
        >
          <Heart size={15} fill="#fff" />
          Get support now
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════ PATTERNS ════
function PatternsScreen() {
  return (
    <div className="px-4 pb-6 space-y-3">
      {/* summary card with animated bars */}
      <div className="rounded-[16px] p-4" style={{ background: CREAM, boxShadow: CARD_SHADOW }}>
        <p className="text-[13px] uppercase tracking-[0.6px] mb-3" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: SAGE_LIGHT }}>
          Summary
        </p>
        <div className="space-y-3">
          {SUMMARY_METRICS.map((m, i) => (
            <div key={m.label}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[14px]" style={{ fontFamily: "'Quicksand:Medium',sans-serif", color: "#2a3a0a" }}>
                  {m.label}
                </span>
                <span className="text-[14px]" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: "#6b6b68" }}>
                  {m.value.toFixed(1)}
                </span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(119,133,56,0.12)" }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: m.tone }}
                  initial={{ width: 0 }}
                  animate={{ width: `${(m.value / 5) * 100}%` }}
                  transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 + i * 0.08 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* hard moments logged */}
      <div className="rounded-[16px] p-4" style={{ background: CREAM, boxShadow: CARD_SHADOW }}>
        <p className="text-[13px] uppercase tracking-[0.6px] mb-3" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: SAGE_LIGHT }}>
          Hard moments logged
        </p>
        <div className="relative pl-4">
          {/* timeline line */}
          <div className="absolute left-[3px] top-1.5 bottom-1.5 w-px" style={{ background: "rgba(119,133,56,0.25)" }} />
          <div className="space-y-3.5">
            {HARD_MOMENTS.map((m) => (
              <div key={m.text + m.date} className="relative">
                <span className="absolute -left-4 top-1 w-2 h-2 rounded-full" style={{ background: SAGE_LIGHT }} />
                <p className="text-[14px] leading-snug" style={{ fontFamily: "'Quicksand:Medium',sans-serif", color: "#2a3a0a" }}>
                  {m.text}
                </p>
                <p className="text-[13px] mt-0.5" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#6b7549" }}>
                  {m.date}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* pattern insight */}
      <div
        className="rounded-[16px] p-4"
        style={{ background: "linear-gradient(115deg, #f4f6ee 0%, #eef2e2 100%)", boxShadow: CARD_SHADOW }}
      >
        <p className="text-[13px] uppercase tracking-[0.6px] mb-2" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: SAGE_LIGHT }}>
          Pattern insight
        </p>
        <p className="text-[14px] leading-[1.6] italic" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#3f3f3f" }}>
          “{PATTERN_INSIGHT}”
        </p>
      </div>

      {/* most common feelings */}
      <div className="rounded-[16px] p-4" style={{ background: CREAM, boxShadow: CARD_SHADOW }}>
        <p className="text-[13px] uppercase tracking-[0.6px] mb-3" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: SAGE_LIGHT }}>
          Most common feelings
        </p>
        <div className="flex flex-wrap gap-2">
          {COMMON_FEELINGS.map((f) => (
            <span
              key={f}
              className="rounded-full px-3 py-1.5 text-[14px]"
              style={{ background: "rgba(255,168,202,0.18)", color: "#9c4d6e", fontFamily: "'Quicksand:Medium',sans-serif" }}
            >
              {f}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════ QUESTIONS ════
function QuestionsScreen({
  questions,
  onToggle,
  onAdd,
  onPreview,
}: {
  questions: QuestionItem[];
  onToggle: (id: string) => void;
  onAdd: (text: string) => void;
  onPreview: () => void;
}) {
  const [draft, setDraft] = useState("");

  const submit = () => {
    const t = draft.trim();
    if (!t) return;
    onAdd(t);
    setDraft("");
  };

  return (
    <div className="px-4 pb-6 space-y-3">
      {/* suggested + selected questions */}
      <div className="rounded-[16px] p-4" style={{ background: CREAM, boxShadow: CARD_SHADOW }}>
        <p className="text-[13px] uppercase tracking-[0.6px] mb-3" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: SAGE_LIGHT }}>
          Suggested — from your check-ins
        </p>
        <div className="space-y-1">
          {questions.map((q, idx) => (
            <button
              key={q.id}
              onClick={() => onToggle(q.id)}
              className="w-full flex items-start gap-3 py-2.5 text-left"
              style={{ borderBottom: idx < questions.length - 1 ? "1px solid rgba(119,133,56,0.1)" : "none" }}
            >
              <div
                className="shrink-0 mt-0.5 w-5 h-5 rounded-[5px] flex items-center justify-center transition-all duration-200"
                style={{
                  background: q.checked ? SAGE : "transparent",
                  border: `1.5px solid ${q.checked ? SAGE : "rgba(119,133,56,0.4)"}`,
                }}
              >
                {q.checked && <Check size={12} color="#fff" strokeWidth={2.5} />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] leading-snug" style={{ fontFamily: "'Quicksand:Medium',sans-serif", color: "#2a3a0a" }}>
                  {q.text}
                </p>
                <p className="text-[13px] mt-0.5" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#6b7549" }}>
                  {q.source}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* add your own */}
      <div className="rounded-[16px] p-4" style={{ background: CREAM, boxShadow: CARD_SHADOW }}>
        <p className="text-[13px] uppercase tracking-[0.6px] mb-2" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: SAGE_LIGHT }}>
          Add your own
        </p>
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="e.g. I want to ask whether my anxiety is normal at this stage…"
          rows={2}
          className="w-full resize-none rounded-[10px] px-3 py-2.5 text-[14px] outline-none"
          style={{
            background: SAGE_BG,
            border: "1px solid rgba(119,133,56,0.25)",
            fontFamily: "'Quicksand:Regular',sans-serif",
            color: GREEN_TEXT,
          }}
        />
        <button
          onClick={submit}
          disabled={!draft.trim()}
          className="mt-2.5 w-full h-[40px] rounded-[40px] flex items-center justify-center gap-2 text-[13px] transition-all active:scale-[0.98]"
          style={{
            border: `1.5px solid ${SAGE}`,
            color: draft.trim() ? SAGE : SAGE_LIGHT,
            opacity: draft.trim() ? 1 : 0.6,
            background: "transparent",
            fontFamily: "'Quicksand:SemiBold',sans-serif",
          }}
        >
          <Plus size={15} />
          Add question
        </button>
      </div>

      <PrimaryButton onClick={onPreview}>Looks good. Preview brief</PrimaryButton>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════ BRIEF ════
function BriefScreen({
  name,
  daysPostpartum,
  selectedQuestions,
  birthType,
  appt,
}: {
  name: string;
  daysPostpartum: number;
  selectedQuestions: QuestionItem[];
  birthType?: string;
  appt: ApptInfo;
}) {
  const [shared, setShared] = useState<null | "pdf" | "send">(null);
  const deliveryLabel = birthType || "Vaginal birth";

  const sections = [
    {
      label: "Profile",
      body: `${deliveryLabel}, first-time mother, ${daysPostpartum} days postpartum. Completed 6 daily check-ins.`,
    },
    {
      label: "Key patterns",
      body: "Mood avg 3.4/5 — improving. Sleep avg 2.0/5 — consistently lowest. Anxiety avg 2.9/5 — spikes at night.",
    },
    {
      label: "Hard moments",
      body: "3 logged. Clustered late night. Used grounding exercises. One episode required reaching out to partner.",
    },
  ];

  return (
    <div className="px-4 pb-6 space-y-4">
      {/* document card */}
      <div className="rounded-[18px] overflow-hidden" style={{ background: CREAM, boxShadow: CARD_SHADOW }}>
        {/* dark header */}
        <div className="px-4 py-3.5" style={{ background: `linear-gradient(135deg, ${SAGE} 0%, #5e6b2e 100%)` }}>
          <p className="text-[16px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#fff" }}>
            Mantra Patient Brief
          </p>
          <div className="flex items-center gap-1.5 mt-1 flex-wrap">
            {[name, `Day ${daysPostpartum} postpartum`, `For ${appt?.doctor ?? "your doctor"}`, appt?.formatted ?? "No appointment"].map((meta, i, arr) => (
              <div key={meta} className="flex items-center gap-1.5">
                <span className="text-[13px]" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "rgba(255,255,255,0.85)" }}>
                  {meta}
                </span>
                {i < arr.length - 1 && <span className="w-1 h-1 rounded-full" style={{ background: "rgba(255,255,255,0.5)" }} />}
              </div>
            ))}
          </div>
          <p className="text-[13px] mt-2" style={{ fontFamily: "'Quicksand:Light',sans-serif", color: "rgba(255,255,255,0.65)" }}>
            Note: Self-reported via Mantra. Not a clinical assessment.
          </p>
        </div>

        {/* body sections */}
        <div className="p-4 space-y-3.5">
          {sections.map((s) => (
            <div key={s.label}>
              <p className="text-[13px] uppercase tracking-[0.6px] mb-1" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: SAGE_LIGHT }}>
                {s.label}
              </p>
              <p className="text-[14px] leading-[1.55]" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#3f3f3f" }}>
                {s.body}
              </p>
              <div className="mt-3 h-px" style={{ background: "rgba(119,133,56,0.12)" }} />
            </div>
          ))}

          {/* patient questions — reflects selections from the Questions screen */}
          <div>
            <p className="text-[13px] uppercase tracking-[0.6px] mb-1.5" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: SAGE_LIGHT }}>
              Patient's questions
            </p>
            {selectedQuestions.length > 0 ? (
              <ul className="space-y-1.5">
                {selectedQuestions.map((q) => (
                  <li key={q.id} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: BLUSH }} />
                    <span className="text-[14px] leading-[1.5]" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#3f3f3f" }}>
                      {q.text}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[14px] italic" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#6b7549" }}>
                No questions selected yet — add them on the Questions screen.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* trust note */}
      <div className="flex items-center justify-center gap-1.5">
        <ShieldCheck size={13} style={{ color: SAGE_LIGHT }} />
        <p className="text-[13px]" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#6b7549" }}>
          Only shared when you choose to send it.
        </p>
      </div>

      {/* actions */}
      <div className="space-y-2.5">
        <button
          onClick={() => setShared("pdf")}
          className="w-full h-[48px] rounded-[40px] flex items-center justify-center gap-2 text-[16px] active:scale-[0.98] transition-transform"
          style={{ border: `1.5px solid ${SAGE}`, color: SAGE, background: "transparent", fontFamily: "'Quicksand:Bold',sans-serif" }}
        >
          <Download size={17} />
          Download PDF
        </button>
        <PrimaryButton onClick={() => setShared("send")} icon={<Share2 size={16} />}>
          Share with {appt?.doctor ?? "your doctor"}
        </PrimaryButton>
      </div>

      {/* confirmation toast */}
      <AnimatePresence>
        {shared && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="rounded-[14px] p-3 flex items-center gap-2.5"
            style={{ background: "rgba(119,133,56,0.12)", border: `1px solid ${SAGE_LIGHT}` }}
          >
            <Check size={16} style={{ color: SAGE }} />
            <p className="text-[14px]" style={{ fontFamily: "'Quicksand:Medium',sans-serif", color: GREEN_TEXT }}>
              {shared === "pdf"
                ? "Your brief is ready to download."
                : `Sent to ${appt?.doctor ?? "your doctor"}. They'll see it before your visit.`}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── types + main ─────────────────────────────────────────────────────────────
type DoctorSubScreen = "overview" | "patterns" | "questions" | "brief";

function makeSUBTITLE(doctorName: string) {
  return {
    patterns: { title: "Patterns", subtitle: "Based on your last 18 days of check-ins" },
    questions: { title: "Questions", subtitle: "Tick what you want to raise. Add your own below." },
    brief: { title: "Brief", subtitle: `Review before sharing with ${doctorName}` },
  };
}

export function DoctorScreen({ gs, role = "mother", data }: { gs: GlobalState; role?: Role; data?: UserData }) {
  const [screen, setScreen] = useState<DoctorSubScreen>("overview");
  const [questions, setQuestions] = useState<QuestionItem[]>(INITIAL_QUESTIONS);

  const access = DOCTOR_ACCESS[role];
  const rm = roleMeta(role);
  const name = (data?.name || gs.user.name || "Maya").trim();
  const birthType = data?.birthType || "";
  const appt = computeAppointment(data?.appointmentDate);
  const SUB_TITLE = makeSUBTITLE(appt?.doctor ?? "your doctor");
  // days postpartum from birth date, falling back to the wireframe's 18
  const daysPostpartum = (() => {
    const bd = data?.birthDate || gs.user.birthDate;
    const d = new Date(bd);
    if (isNaN(d.getTime())) return 18;
    const diff = Math.floor((Date.now() - d.getTime()) / 86_400_000);
    return diff > 0 ? diff : 18;
  })();

  const toggleQuestion = (id: string) =>
    setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, checked: !q.checked } : q)));

  const addQuestion = (text: string) =>
    setQuestions((prev) => [...prev, { id: `c${Date.now()}`, text, source: "added by you", checked: true }]);

  const selectedQuestions = questions.filter((q) => q.checked);

  const isOverview = screen === "overview";

  // Friend role: no medical data — show a support-suggestions screen instead
  if (access === "none") {
    const suggestions = ROLE_SUGGESTIONS[role];
    return (
      <motion.div
        className="relative w-full h-full overflow-y-auto"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }} style={{ background: "transparent" }}
      >
        <div className="px-4 pt-[64px] pb-[116px] space-y-4">
          <h1 className="text-[26px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#2a3a0a" }}>
            {rm.emoji} Support, not data
          </h1>
          <p className="text-[14px]" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#5c6747" }}>
            As a friend, you don't see her medical data — but you can show up in ways that matter most.
          </p>
          <div className="grid grid-cols-2 gap-3 pt-2">
            {suggestions.map((s, i) => (
              <div
                key={s.label}
                className="flex flex-col items-center justify-center gap-1.5 rounded-[16px] p-4"
                style={{ background: `${rm.accent}22`, border: `1.5px solid ${rm.accent}66` }}
              >
                <span className="text-[28px] leading-none">{s.icon}</span>
                <span className="text-[14px] text-center" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: "#2a3a0a" }}>{s.label}</span>
                {s.sub && <span className="text-[12px] text-center" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#6b7549" }}>{s.sub}</span>}
              </div>
            ))}
          </div>
          <div className="rounded-[16px] p-4" style={{ background: "#f4f6ee", border: "1px solid rgba(119,133,56,0.18)" }}>
            <p className="text-[14px]" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: "#2a3a0a" }}>
              Why can't I see her data?
            </p>
            <p className="mt-1 text-[13px] leading-[1.6]" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#5c6747" }}>
              Her health information is private and shared only with people she explicitly trusts. This keeps Mantra safe for vulnerable moments.
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  // Parent role: high-level wellbeing overview only (no patterns/questions/brief nav)
  if (access === "overview") {
    return (
      <motion.div
        className="relative w-full h-full overflow-y-auto"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }} style={{ background: "transparent" }}
      >
        <div className="px-4 pt-[64px] pb-[116px] space-y-4">
          <h1 className="text-[26px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#2a3a0a" }}>
            Her wellbeing
          </h1>
          <p className="text-[14px]" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#5c6747" }}>
            A gentle overview of how she's been doing.
          </p>
          {/* appointment card */}
          <div className="rounded-[18px] p-4" style={{ background: "linear-gradient(120deg, #fff2f7 0%, #ffe0ec 100%)", boxShadow: "0 2px 12px rgba(255,168,202,0.28)" }}>
            <p className="text-[13px] mb-1" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: "#b25b7f" }}>Upcoming appointment</p>
            {appt ? (
              <>
                <p className="text-[16px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#2a3a0a" }}>{appt.doctor}</p>
                <p className="text-[14px] mt-0.5" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#5b5b5b" }}>{appt.clinic} · {appt.time}</p>
                <span className="inline-flex items-center mt-2 rounded-full px-2.5 py-1 text-[13px]" style={{ background: "rgba(255,168,202,0.22)", color: "#b25b7f", fontFamily: "'Quicksand:SemiBold',sans-serif" }}>
                  {appt.daysAway} {appt.daysAway === 1 ? "day" : "days"} away
                </span>
              </>
            ) : (
              <p className="text-[15px] mt-1" style={{ fontFamily: "'Quicksand:Medium',sans-serif", color: "#5b5b5b" }}>No appointment scheduled</p>
            )}
          </div>
          {/* summary metrics */}
          <div className="rounded-[16px] p-4 space-y-3" style={{ background: CREAM, boxShadow: CARD_SHADOW }}>
            <p className="text-[13px] uppercase tracking-[0.6px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: SAGE_LIGHT }}>Overall progress</p>
            {SUMMARY_METRICS.map((m) => (
              <div key={m.label} className="flex items-center gap-3">
                <p className="w-[80px] text-[13px] shrink-0" style={{ fontFamily: "'Quicksand:Medium',sans-serif", color: "#2a3a0a" }}>{m.label}</p>
                <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "rgba(119,133,56,0.12)" }}>
                  <div className="h-full rounded-full" style={{ width: `${(m.value / 5) * 100}%`, background: m.tone }} />
                </div>
                <span className="text-[13px] w-6 text-right shrink-0" style={{ fontFamily: "'Quicksand:Medium',sans-serif", color: "#5c6747" }}>{m.value}</span>
              </div>
            ))}
          </div>
          <p className="text-[13px] text-center px-4" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#6b7549" }}>
            Detailed health data is private to her. This summary is shared with your care permissions.
          </p>
        </div>
      </motion.div>
    );
  }

  // Partner role: appointment + summary metrics (no personal brief export)
  if (access === "summary") {
    const navCards = [
      { icon: <BarChart3 size={20} color="#fff" />, title: "Her patterns", sub: "A gentle read of her recent signals" },
      { icon: <MessageCircle size={20} color="#fff" />, title: "How to help", sub: "Practical support suggestions" },
    ];
    return (
      <motion.div
        className="relative w-full h-full overflow-y-auto"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }} style={{ background: "transparent" }}
      >
        <div className="px-4 pt-[64px] pb-[116px] space-y-4">
          <h1 className="text-[26px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#2a3a0a" }}>Her care</h1>
          <p className="text-[14px]" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#5c6747" }}>
            Stay informed so you can support her at the right moments.
          </p>
          {/* appointment card */}
          <AppointmentCard appt={appt} />
          {/* her patterns summary */}
          <div className="rounded-[16px] p-4 space-y-3" style={{ background: CREAM, boxShadow: CARD_SHADOW }}>
            <p className="text-[13px] uppercase tracking-[0.6px]" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: SAGE_LIGHT }}>Her recent signals</p>
            {SUMMARY_METRICS.map((m) => (
              <div key={m.label} className="flex items-center gap-3">
                <p className="w-[80px] text-[13px] shrink-0" style={{ fontFamily: "'Quicksand:Medium',sans-serif", color: "#2a3a0a" }}>{m.label}</p>
                <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "rgba(119,133,56,0.12)" }}>
                  <div className="h-full rounded-full" style={{ width: `${(m.value / 5) * 100}%`, background: m.tone }} />
                </div>
              </div>
            ))}
          </div>
          {/* support suggestions */}
          <div className="rounded-[16px] p-4" style={{ background: SAGE_BG, border: "1px solid rgba(119,133,56,0.18)" }}>
            <p className="text-[13px] uppercase tracking-[0.6px] mb-3" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: SAGE_LIGHT }}>How to support her now</p>
            {ROLE_SUGGESTIONS[role].map((s) => (
              <div key={s.label} className="flex items-center gap-3 py-2 border-b last:border-b-0" style={{ borderColor: "rgba(119,133,56,0.1)" }}>
                <span className="text-[20px]">{s.icon}</span>
                <div>
                  <p className="text-[14px]" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: "#2a3a0a" }}>{s.label}</p>
                  {s.sub && <p className="text-[13px]" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#6b7549" }}>{s.sub}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="relative w-full h-full overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      style={{ background: "transparent" }}
    >
      <AnimatePresence mode="popLayout">
        {isOverview ? (
          <motion.div
            key="overview"
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -30, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
          >
            <OverviewScreen onNavigate={setScreen} name={name} appt={appt} />
          </motion.div>
        ) : (
          <motion.div
            key={screen}
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 60, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
          >
            <SubHeader
              title={SUB_TITLE[screen as Exclude<DoctorSubScreen, "overview">].title}
              subtitle={SUB_TITLE[screen as Exclude<DoctorSubScreen, "overview">].subtitle}
              onBack={() => setScreen("overview")}
            />
            {screen === "patterns" && <PatternsScreen />}
            {screen === "questions" && (
              <QuestionsScreen
                questions={questions}
                onToggle={toggleQuestion}
                onAdd={addQuestion}
                onPreview={() => setScreen("brief")}
              />
            )}
            {screen === "brief" && (
              <BriefScreen name={name} daysPostpartum={daysPostpartum} selectedQuestions={selectedQuestions} birthType={birthType} appt={appt} />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-24" />
    </motion.div>
  );
}
