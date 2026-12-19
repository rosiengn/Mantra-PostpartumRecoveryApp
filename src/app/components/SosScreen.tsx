import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Leaf,
  MessageCircle,
  Siren,
  ChevronRight,
  X,
  ArrowLeft,
  Phone,
  Pencil,
  Check,
} from "lucide-react";

import { ImageWithFallback } from "./figma/ImageWithFallback";
import { BreathExercise } from "./BreathExercise";
import { CrayonIcon, type CrayonIconName } from "./CrayonIcon";
import type { CircleMember } from "./screens";
import wateringCan from "../../imports/Sos/8d763957ccdcf10406b50be2a10a4f360e99ad0c.png";
import frameCan from "../../imports/Frame182/8d763957ccdcf10406b50be2a10a4f360e99ad0c.png";
import frameDrop from "../../imports/Frame182/71d4b9b86dc0286fa947e8491ef212c418796bfa.png";

type Action = "breathe" | "talk" | "emergency";

export interface SupportContext {
  name: string;
  weeks: number;
  mood: string;
  sleep: string;
  body: string;
  recipients: string[];
  /** the user's support circle; members with a phone number can be called or texted */
  circle?: CircleMember[];
}

const DEFAULT_CONTEXT: SupportContext = {
  name: "Maya",
  weeks: 6,
  mood: "overwhelmed",
  sleep: "low",
  body: "tense",
  recipients: ["Abu", "Mom"],
};

/**
 * Draft a supportive message. Asks the app's own server function
 * (api/draft-message.ts on Vercel), which holds the API key on the server.
 * When that isn't available (local dev, no key configured, or an error), it
 * falls back to a warm local draft so the flow still works.
 */
async function draftMessage(ctx: SupportContext, recipient: string): Promise<string> {
  try {
    const res = await fetch("/api/draft-message", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        recipient,
        name: ctx.name,
        weeks: ctx.weeks,
        mood: ctx.mood,
        sleep: ctx.sleep,
        body: ctx.body,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      const text = typeof data?.text === "string" ? data.text.trim() : "";
      if (text) return text;
    }
  } catch {
    // network error: use the local draft below
  }

  // local fallback — warm draft based on the same check-in context
  await new Promise((r) => setTimeout(r, 600));
  const opener = recipient;
  const drafts: Record<string, string> = {
    overwhelmed: `Hey ${opener}, today is feeling really heavy and I'm having a hard time. I don't need you to fix anything — I just didn't want to hold it alone. Could you check in on me a little today? It would mean a lot.`,
    stressed: `Hi ${opener}, I'm a bit stretched thin today and could use a gentle hand. Nothing dramatic, I just feel tense and tired. If you have a moment to call or come by, I'd really love that.`,
    tired: `Hey ${opener}, I'm running on empty today. Sleep was rough and I'm worn out. Would you be able to help with something small, or just keep me company for a bit? Thank you.`,
    balanced: `Hi ${opener}, I'm doing okay today but I'd love to lean on you a little. Could we catch up soon? It always helps to feel close to you right now.`,
    bright: `Hey ${opener}, today feels a touch lighter and I thought of you. I'd love to share a bit of it — call me when you can? Thank you for being in my corner.`,
  };
  return drafts[ctx.mood] ?? drafts.overwhelmed;
}

const fade = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

export function SosScreen({
  onClose,
  context = DEFAULT_CONTEXT,
}: {
  onClose: () => void;
  context?: SupportContext;
}) {
  const [active, setActive] = useState<Action | null>(null);
  const [glow, setGlow] = useState<Action | null>(null);

  const choose = (a: Action) => {
    setGlow(a);
    // soft glow/pulse, then progressively disclose the next section
    setTimeout(() => {
      setActive(a);
      setGlow(null);
    }, 450);
  };

  return (
    <motion.div
      className="absolute inset-0 z-50 overflow-hidden"
      style={{ background: "#fff5eb" }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
    >
      {/* ambient warm radial glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-[60px] h-[760px] w-[460px] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,136,169,0.22), rgba(255,136,169,0) 72%)",
          filter: "blur(40px)",
        }}
      />
      {/* subtle noise texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* close */}
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-12 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-[#3f5932] shadow-sm active:scale-95"
      >
        <X size={20} />
      </button>

      <div className="relative h-full overflow-y-auto overflow-x-hidden px-6 pb-10 pt-16">
        {/* ---------------------------------------------- REASSURANCE FRAME
            Shown above the divider while the user hasn't chosen an option yet;
            fades out once they tap one of the options below. */}
        <AnimatePresence>
          {active === null && (
            <motion.div
              key="reassurance"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="relative mx-auto h-[260px] w-[300px]"
            >
              {/* Adapted from imports/Frame182 — app typography (Quicksand),
                  animated/interactive water drop, scaled to 0.95. */}
              <div className="relative size-full" style={{ transform: "scale(0.65)", transformOrigin: "center top" }}>
                <p
                  className="-translate-x-1/2 [word-break:break-word] absolute leading-[normal] left-[calc(50%-4.73px)] text-[24px] text-black text-center top-[305px] w-[301px]"
                  style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
                >
                  You did the right thing.
                </p>
                {/* watering can */}
                <div className="absolute flex items-center justify-center left-[80px] size-[230.468px] top-0">
                  <div className="flex-none rotate-[-32.3deg]">
                    <div className="relative size-[167.053px]" data-name="image 3">
                      <ImageWithFallback alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={frameCan} />
                    </div>
                  </div>
                </div>
                {/* water drop — gentle continuous drip + tap to splash */}
                <motion.button
                  type="button"
                  className="absolute left-[80px] size-[141px] top-[141px]"
                  data-name="image 4"
                  aria-label="water drop"
                  animate={{ y: [0, 6, 0], scale: [1, 1.04, 1] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  whileTap={{ scale: 1.18, y: 10 }}
                >
                  <ImageWithFallback alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={frameDrop} />
                </motion.button>
                <p
                  className="-translate-x-1/2 [word-break:break-word] absolute leading-[normal] left-[150.5px] text-[#e36d9b] text-[20px] text-center top-[337px] w-[225px]"
                  style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}
                >
                  reaching out matters.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ---------------------------------------------- TRANSITION DIVIDER */}
        <motion.div
          className="my-7 flex items-center justify-center gap-2"
          {...fade}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <span
            className="h-px w-16"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,168,202,0), rgba(255,168,202,0.7))",
            }}
          />
          <CrayonIcon name="flower" size={16} />
          <span
            className="h-px w-16"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,168,202,0.7), rgba(255,168,202,0))",
            }}
          />
        </motion.div>

        {/* ---------------------------------------------- ACTION / DISCLOSURE */}
        <AnimatePresence mode="wait">
          {active === null ? (
            <motion.div
              key="options"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, delay: 0.3 }}
            >
              <h2
                className="mb-3 text-[18px] text-black"
                style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
              >
                What would help most right now?
              </h2>

              <div className="flex flex-col gap-3">
                <OptionCard
                  glow={glow === "breathe"}
                  onClick={() => choose("breathe")}
                  icon={<Leaf size={22} color="#EBEEE2" />}
                  iconBg="#274418"
                  title="Help me breathe through this"
                  sub="3-minute grounding exercise"
                  bg="linear-gradient(106deg, #dae8d5 0.5%, #f9f3ec 124%)"
                />
                <OptionCard
                  glow={glow === "talk"}
                  onClick={() => choose("talk")}
                  icon={<MessageCircle size={22} color="#EBEEE2" />}
                  iconBg="#274418"
                  title="I need to talk to someone"
                  sub="Connect with support"
                  bg="linear-gradient(106deg, #dae8d5 0.5%, #f9f3ec 124%)"
                />
                <OptionCard
                  glow={glow === "emergency"}
                  onClick={() => choose("emergency")}
                  icon={<Siren size={22} color="#BE004A" />}
                  iconBg="#ffd0d0"
                  title="This feels like an emergency"
                  sub="Call emergency services or go to ER"
                  bg="#fff1f1"
                  danger
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
            >
              <button
                onClick={() => setActive(null)}
                className="mb-4 flex items-center gap-1 text-[14px] text-[#3f5932] active:scale-95"
                style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}
              >
                <ArrowLeft size={16} /> Back to options
              </button>

              {active === "talk" && <TalkPanel context={context} />}
              {active === "emergency" && <EmergencyPanel />}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ---------------------------------------------- SAFETY NOTE */}
        <motion.p
          className="mx-auto mt-8 max-w-[300px] text-center text-[14px] leading-[18px] text-[#9a9a8f]"
          style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          This moment has been quietly saved to help understand your patterns over
          time.
        </motion.p>
      </div>

      {/* full-screen 5-4-3-2-1 breathing exercise */}
      <AnimatePresence>
        {active === "breathe" && (
          <BreathExercise
            onHome={onClose}
            onTalk={() => setActive("talk")}
            onBack={() => setActive(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function OptionCard({
  icon,
  iconBg,
  title,
  sub,
  bg,
  glow,
  danger,
  onClick,
}: {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  sub: string;
  bg: string;
  glow: boolean;
  danger?: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-[16px] p-3 text-left"
      style={{
        background: bg,
        boxShadow: danger
          ? "0 4px 16px rgba(190,0,74,0.12)"
          : "0 4px 16px rgba(63,89,50,0.10)",
        outline: danger ? "1px solid rgba(255,0,0,0.45)" : "none",
      }}
      animate={
        glow
          ? {
              scale: [1, 1.03, 1],
              boxShadow: [
                "0 4px 16px rgba(63,89,50,0.10)",
                `0 0 0 6px ${danger ? "rgba(255,120,120,0.35)" : "rgba(255,168,202,0.45)"}`,
                "0 4px 16px rgba(63,89,50,0.10)",
              ],
            }
          : {}
      }
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.45 }}
    >
      <div
        className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[12px]"
        style={{ background: iconBg }}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p
          className="text-[14px] text-black"
          style={{ fontFamily: "'Inter:Medium', sans-serif" }}
        >
          {title}
        </p>
        <p
          className="text-[14px] text-[#5b5b5b]"
          style={{ fontFamily: "'Inter:Regular', sans-serif" }}
        >
          {sub}
        </p>
      </div>
      <ChevronRight size={22} color={danger ? "#BE004A" : "#3f5932"} />
    </motion.button>
  );
}

/** digits and a leading + only, for tel: and sms: links */
function dialable(phone?: string) {
  if (!phone) return "";
  const p = phone.trim();
  const digits = p.replace(/[^\d]/g, "");
  if (digits.length < 3) return "";
  return (p.startsWith("+") ? "+" : "") + digits;
}

/**
 * Support lines with numbers checked on their official sites (Dec 2026):
 * - National Maternal Mental Health Hotline (HRSA): 1-833-TLC-MAMA, call or text
 * - 988 Suicide & Crisis Lifeline: call or text 988, 24/7
 * Both are US services.
 */
const SUPPORT_LINES: { title: string; sub: string; tel: string; sms: string }[] = [
  {
    title: "Maternal Mental Health Hotline",
    sub: "Call or text 1-833-852-6262 · free, any time",
    tel: "+18338526262",
    sms: "+18338526262",
  },
  {
    title: "988 Suicide & Crisis Lifeline",
    sub: "Call or text 988 · free, 24/7",
    tel: "988",
    sms: "988",
  },
];

function TalkPanel({ context }: { context: SupportContext }) {
  // people from the user's circle who have a phone number to call
  const callable = (context.circle ?? []).filter((m) => dialable(m.phone));

  return (
    <div className="flex flex-col gap-3">
      <p
        className="text-[14px] text-[#4f4f4f]"
        style={{ fontFamily: "'Inter:Regular', sans-serif" }}
      >
        You don&rsquo;t have to explain everything. Just reach out.
      </p>

      {/* call someone in your circle — only people with a phone number */}
      {callable.map((m) => (
        <SupportRow
          key={m.id}
          icon="phone"
          iconColor="#5b9821"
          title={`Call ${m.name}`}
          sub={`${m.relationship} · in your circle`}
          tel={dialable(m.phone)}
          sms={dialable(m.phone)}
        />
      ))}

      {/* real support lines */}
      {SUPPORT_LINES.map((l) => (
        <SupportRow
          key={l.title}
          icon="handshake"
          iconColor="#d56a93"
          title={l.title}
          sub={l.sub}
          tel={l.tel}
          sms={l.sms}
        />
      ))}
      <p
        className="-mt-1 text-[12px] text-[#5b5b5b]"
        style={{ fontFamily: "'Inter:Regular', sans-serif" }}
      >
        These lines are for the US. If you or your baby are in danger, call 911.
      </p>

      {/* AI-drafted message */}
      <p
        className="mt-3 text-[14px] text-[#4f4f4f]"
        style={{ fontFamily: "'Inter:Regular', sans-serif" }}
      >
        Send a message
      </p>
      <WriteForMe context={context} />
    </div>
  );
}

/** a support option: tapping the row calls; the small Text button opens messages */
function SupportRow({
  icon,
  iconColor,
  title,
  sub,
  tel,
  sms,
}: {
  icon: CrayonIconName;
  iconColor: string;
  title: string;
  sub: string;
  tel: string;
  sms?: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-[14px] bg-[#fdfbf7] p-3 shadow-[0_2px_10px_rgba(63,89,50,0.08)]">
      <a
        href={`tel:${tel}`}
        className="flex min-w-0 flex-1 items-center gap-3 text-left active:scale-[0.99]"
        aria-label={`Call ${title}`}
      >
        <CrayonIcon name={icon} size={24} color={iconColor} />
        <span className="min-w-0 flex-1">
          <span
            className="block text-[16px] text-black"
            style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}
          >
            {title}
          </span>
          <span
            className="block text-[13px] text-[#5b5b5b]"
            style={{ fontFamily: "'Inter:Regular', sans-serif" }}
          >
            {sub}
          </span>
        </span>
        <Phone size={18} color="#3f5932" aria-hidden />
      </a>
      {sms && (
        <a
          href={`sms:${sms}`}
          className="flex h-[32px] shrink-0 items-center gap-1 rounded-full bg-[#eef4e4] px-3 text-[13px] text-[#3f5932] active:scale-95"
          style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}
          aria-label={`Text ${title}`}
        >
          <MessageCircle size={14} aria-hidden /> Text
        </a>
      )}
    </div>
  );
}

// "handoff" = the draft was passed to the phone's messages app, share sheet or
// clipboard. Mantra cannot send it or know whether it was sent, so it never
// claims it was.
type WriteState = "idle" | "loading" | "ready" | "handoff" | "error";
type Handoff = "sms" | "share" | "copy";

function WriteForMe({ context }: { context: SupportContext }) {
  const [open, setOpen] = useState(false);
  const [recipient, setRecipient] = useState<string | null>(null);
  const [state, setState] = useState<WriteState>("idle");
  const [draft, setDraft] = useState("");
  const [handoff, setHandoff] = useState<Handoff>("sms");

  const reset = () => {
    setRecipient(null);
    setState("idle");
    setDraft("");
  };

  // phone number for the chosen recipient, if they are in the circle with one
  const recipientPhone = dialable(
    (context.circle ?? []).find((m) => m.name === recipient)?.phone,
  );
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";
  const sendMode: Handoff = recipientPhone ? "sms" : canShare ? "share" : "copy";
  // iOS and Android both accept "sms:<number>?&body=<text>"
  const smsHref = recipientPhone
    ? `sms:${recipientPhone}?&body=${encodeURIComponent(draft)}`
    : "";
  const toggle = () => {
    if (open) {
      setOpen(false);
      setTimeout(reset, 250);
    } else {
      setOpen(true);
    }
  };

  const generate = async () => {
    if (!recipient) return;
    setState("loading");
    try {
      const text = await draftMessage(context, recipient);
      setDraft(text);
      setState("ready");
    } catch {
      setState("error");
    }
  };

  // hand the draft to the device; nothing is sent from Mantra itself
  const shareOrCopy = async () => {
    if (sendMode === "share") {
      try {
        await navigator.share({ text: draft });
        setHandoff("share");
        setState("handoff");
      } catch (err) {
        // the user closed the share sheet: stay on the draft
        if ((err as DOMException)?.name !== "AbortError") {
          await copyDraft();
        }
      }
      return;
    }
    await copyDraft();
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setHandoff("copy");
      setState("handoff");
    } catch {
      setState("error");
    }
  };

  const sendLabel =
    sendMode === "sms" ? "Open in Messages" : sendMode === "share" ? "Share message" : "Copy message";

  return (
    <div className="rounded-[14px] bg-[#fdfbf7] p-3 shadow-[0_2px_10px_rgba(63,89,50,0.08)]">
      {/* header row */}
      <button onClick={toggle} className="flex w-full items-center gap-3 text-left">
        <span className="flex h-[22px] w-[22px] items-center justify-center">
          <Pencil size={20} color="#3f5932" />
        </span>
        <span className="flex-1">
          <span className="block text-[16px] text-black" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}>
            Write it for me
          </span>
          <span className="block text-[13px] text-[#5b5b5b]" style={{ fontFamily: "'Inter:Regular', sans-serif" }}>
            We&rsquo;ll draft something based on how you&rsquo;re feeling
          </span>
        </span>
        <motion.span animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.25, ease: "easeInOut" }}>
          <ChevronRight size={20} color="#3f5932" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="expanded"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="mt-4 border-t border-[#ece6dd] pt-4">
              {state === "handoff" ? (
                <div className="py-2 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <Check size={18} color="#3f5932" strokeWidth={3} />
                    <span className="text-[14px] text-[#3f5932]" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}>
                      {handoff === "copy" ? "Message copied" : "Your message is ready to send"}
                    </span>
                  </div>
                  <p className="mx-auto mt-1 max-w-[280px] text-[13px] text-[#5b5b5b]" style={{ fontFamily: "'Inter:Regular', sans-serif" }}>
                    {handoff === "copy"
                      ? `Paste it into a message to ${recipient}. Mantra doesn't send it for you.`
                      : `Send it to ${recipient} from your messages app. Mantra doesn't send it for you.`}
                  </p>
                  <button
                    onClick={() => setState("ready")}
                    className="mt-2 text-[14px] text-[#3f5932] underline"
                    style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}
                  >
                    Back to the message
                  </button>
                </div>
              ) : (
                <>
                  {/* recipient selector */}
                  <p className="text-[14px] text-[#5b5b5b]" style={{ fontFamily: "'Inter:Regular', sans-serif" }}>
                    Who is this for?
                  </p>
                  <div className="mt-2 flex gap-2 overflow-x-auto">
                    {context.recipients.map((r) => {
                      const on = recipient === r;
                      return (
                        <button
                          key={r}
                          onClick={() => setRecipient(r)}
                          className="flex-shrink-0 rounded-full px-4 py-1.5 text-[14px] transition-colors duration-200"
                          style={{
                            background: on ? "#3f5932" : "#eef4e4",
                            color: on ? "#fffbf6" : "#3f5932",
                            fontFamily: "'Quicksand:Medium', sans-serif",
                          }}
                        >
                          {r}
                        </button>
                      );
                    })}
                  </div>

                  {/* generate / loader / error */}
                  {state === "idle" && (
                    <button
                      onClick={generate}
                      disabled={!recipient}
                      className="mt-4 h-[44px] w-full rounded-[12px] text-[16px] transition-opacity"
                      style={{
                        background: "#ffa8ca",
                        color: "#3f5932",
                        opacity: recipient ? 1 : 0.45,
                        fontFamily: "'Quicksand:Bold', sans-serif",
                      }}
                    >
                      Generate message
                    </button>
                  )}

                  {state === "loading" && (
                    <div className="mt-4 flex h-[44px] items-center justify-center gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="h-2 w-2 rounded-full bg-[#ffa8ca]"
                          animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
                          transition={{ duration: 1, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                        />
                      ))}
                    </div>
                  )}

                  {state === "error" && (
                    <div className="mt-4 text-center">
                      <p className="text-[14px] text-[#5b5b5b]" style={{ fontFamily: "'Inter:Regular', sans-serif" }}>
                        {draft ? "Couldn't copy the message. Select the text and copy it." : "Something went wrong. Try again."}
                      </p>
                      <button
                        onClick={draft ? () => setState("ready") : generate}
                        className="mt-1 text-[14px] text-[#3f5932] underline"
                        style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}
                      >
                        {draft ? "Back to the message" : "Try again"}
                      </button>
                    </div>
                  )}

                  {state === "ready" && (
                    <div className="mt-4">
                      <textarea
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        className="min-h-[100px] w-full rounded-[10px] border border-[#e3ddd2] bg-white p-3 text-[14px] text-[#333] outline-none"
                        style={{ fontFamily: "'Inter:Regular', sans-serif" }}
                      />
                      {sendMode === "sms" ? (
                        <a
                          href={smsHref}
                          onClick={() => {
                            setHandoff("sms");
                            // let the link open the messages app first
                            setTimeout(() => setState("handoff"), 300);
                          }}
                          className="mt-4 flex h-[52px] w-full items-center justify-center rounded-[14px] text-[16px] text-[#3f5932] active:scale-[0.98]"
                          style={{ background: "#ffa8ca", fontFamily: "'Quicksand:Bold', sans-serif" }}
                        >
                          {sendLabel}
                        </a>
                      ) : (
                        <button
                          onClick={shareOrCopy}
                          className="mt-4 h-[52px] w-full rounded-[14px] text-[16px] text-[#3f5932] active:scale-[0.98]"
                          style={{ background: "#ffa8ca", fontFamily: "'Quicksand:Bold', sans-serif" }}
                        >
                          {sendLabel}
                        </button>
                      )}
                      <button
                        onClick={generate}
                        className="mt-2 h-[44px] w-full text-[14px] text-[#5b5b5b]"
                        style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
                      >
                        Regenerate
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function EmergencyPanel() {
  const [confirm, setConfirm] = useState(false);
  return (
    <div className="rounded-[16px] bg-[#fff1f1] p-5 text-center" style={{ outline: "1px solid rgba(255,0,0,0.45)" }}>
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#ffd0d0]">
        <Siren size={24} color="#BE004A" />
      </div>
      {!confirm ? (
        <>
          <p
            className="text-[16px] text-[#BE004A]"
            style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
          >
            Do you need emergency help?
          </p>
          <p
            className="mx-auto mt-2 max-w-[260px] text-[13px] leading-[19px] text-[#7d5b5b]"
            style={{ fontFamily: "'Inter:Regular', sans-serif" }}
          >
            If you or your baby are in danger, calling emergency services is the
            right thing to do.
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <button
              onClick={() => setConfirm(true)}
              className="flex items-center justify-center gap-2 rounded-[40px] bg-[#BE004A] py-3 text-[16px] text-white active:scale-[0.98]"
              style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
            >
              <Phone size={18} /> Continue to call
            </button>
            <p
              className="text-[14px] text-[#9a8a8a]"
              style={{ fontFamily: "'Inter:Regular', sans-serif" }}
            >
              One more tap before we dial — you&rsquo;re in control.
            </p>
          </div>
        </>
      ) : (
        <>
          <p
            className="text-[16px] text-[#BE004A]"
            style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
          >
            Calling emergency services
          </p>
          <a
            href="tel:911"
            className="mt-4 flex items-center justify-center gap-2 rounded-[40px] bg-[#BE004A] py-3 text-[16px] text-white active:scale-[0.98]"
            style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
          >
            <Phone size={18} /> Call 911 now
          </a>
          <button
            onClick={() => setConfirm(false)}
            className="mt-2 w-full py-2 text-[13px] text-[#7d5b5b]"
            style={{ fontFamily: "'Inter:Regular', sans-serif" }}
          >
            Cancel
          </button>
        </>
      )}
    </div>
  );
}
