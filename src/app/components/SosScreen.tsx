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
 * Draft a supportive message. Calls the Claude API (claude-sonnet-4-6) when a
 * key is configured; otherwise falls back to a warm local draft so the flow
 * works in the prototype without credentials. Throws on real API failure so the
 * caller can show the error state.
 */
async function draftMessage(ctx: SupportContext, recipient: string): Promise<string> {
  const system =
    "You are a warm, compassionate assistant helping a postpartum mother communicate her emotional needs to someone she trusts. Write a short, honest, non-dramatic message she can send right now. Use the recipient's name to open. Write in first person as the mother. Do not mention diagnosis, clinical terms, or the app. Keep it under 60 words. No quotation marks. No subject line. Sound like a real text message, not a formal letter.";
  const user = `Write a message to ${recipient}. The mother's name is ${ctx.name}. She is ${ctx.weeks} weeks postpartum. Today her mood check-in flagged: ${ctx.mood}. Her sleep was ${ctx.sleep}. Her body feeling was ${ctx.body}. She opened the support screen, which means she is reaching out for help.`;

  const apiKey = (import.meta as unknown as { env?: Record<string, string> }).env
    ?.VITE_ANTHROPIC_API_KEY;

  if (apiKey) {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1000,
        system,
        messages: [{ role: "user", content: user }],
      }),
    });
    if (!res.ok) throw new Error(`API ${res.status}`);
    const data = await res.json();
    const text = data?.content?.[0]?.text?.trim();
    if (!text) throw new Error("empty");
    return text;
  }

  // local fallback — warm draft based on the same check-in context
  await new Promise((r) => setTimeout(r, 1200));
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

function TalkPanel({ context }: { context: SupportContext }) {
  const items: { icon: CrayonIconName; iconColor: string; title: string; sub: string }[] = [
    { icon: "phone",     iconColor: "#5b9821", title: "Call someone in your circle", sub: "Abu · Mom" },
    { icon: "message",   iconColor: "#4ea0c8", title: "Message a midwife", sub: "Usually replies in minutes" },
    { icon: "handshake", iconColor: "#d56a93", title: "Peer support line", sub: "Talk to someone who's been there" },
  ];
  return (
    <div className="flex flex-col gap-3">
      <p
        className="text-[14px] text-[#4f4f4f]"
        style={{ fontFamily: "'Inter:Regular', sans-serif" }}
      >
        You don&rsquo;t have to explain everything. Just reach out.
      </p>
      {items.map((it) => (
        <button
          key={it.title}
          className="flex items-center gap-3 rounded-[14px] bg-[#fdfbf7] p-3 text-left shadow-[0_2px_10px_rgba(63,89,50,0.08)] active:scale-[0.99]"
        >
          <CrayonIcon name={it.icon} size={24} color={it.iconColor} />
          <span className="flex-1">
            <span
              className="block text-[16px] text-black"
              style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}
            >
              {it.title}
            </span>
            <span
              className="block text-[13px] text-[#5b5b5b]"
              style={{ fontFamily: "'Inter:Regular', sans-serif" }}
            >
              {it.sub}
            </span>
          </span>
          <ChevronRight size={20} color="#3f5932" />
        </button>
      ))}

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

type WriteState = "idle" | "loading" | "ready" | "sent" | "error";

function WriteForMe({ context }: { context: SupportContext }) {
  const [open, setOpen] = useState(false);
  const [recipient, setRecipient] = useState<string | null>(null);
  const [state, setState] = useState<WriteState>("idle");
  const [draft, setDraft] = useState("");

  const reset = () => {
    setRecipient(null);
    setState("idle");
    setDraft("");
  };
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

  const send = () => {
    setState("sent");
    setTimeout(() => {
      setOpen(false);
      setTimeout(reset, 250);
    }, 2000);
  };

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
              {state === "sent" ? (
                <div className="flex items-center justify-center gap-2 py-2">
                  <Check size={18} color="#3f5932" strokeWidth={3} />
                  <span className="text-[14px] text-[#3f5932]" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}>
                    Sent to {recipient}
                  </span>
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
                        Something went wrong. Try again.
                      </p>
                      <button
                        onClick={generate}
                        className="mt-1 text-[14px] text-[#3f5932] underline"
                        style={{ fontFamily: "'Quicksand:SemiBold', sans-serif" }}
                      >
                        Try again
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
                      <button
                        onClick={send}
                        className="mt-4 h-[52px] w-full rounded-[14px] text-[16px] text-[#3f5932] active:scale-[0.98]"
                        style={{ background: "#ffa8ca", fontFamily: "'Quicksand:Bold', sans-serif" }}
                      >
                        Send to {recipient}
                      </button>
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
