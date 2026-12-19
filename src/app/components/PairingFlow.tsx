import { useState } from "react";
import { motion, AnimatePresence as AP } from "motion/react";
import { CrayonIcon } from "./CrayonIcon";
import type { ScreenProps } from "./screens";
import { roleMeta, type RoleMeta } from "../lib/roles";

/* ─── Mock mother profiles ─────────────────────────────────────────────────── */

interface MockMother {
  id: string;
  name: string;
  handle: string;
  bio: string;
  initials: string;
  avatarColor: string;
}

const MOCK_MOTHERS: MockMother[] = [
  { id: "m1", name: "Ana García",       handle: "@anaflowers",    bio: "6 weeks postpartum · first time mama",    initials: "AG", avatarColor: "#FFC1D6" },
  { id: "m2", name: "Isabella Torres",  handle: "@isabellaheals", bio: "Week 3 of the fourth trimester",           initials: "IT", avatarColor: "#7FA6D6" },
  { id: "m3", name: "Lucía Mendez",     handle: "@luciagrows",    bio: "Healing quietly, day by day",              initials: "LM", avatarColor: "#5BA66F" },
  { id: "m4", name: "Emma Johnson",     handle: "@emmabloom",     bio: "Twin mom · 10 weeks postpartum",           initials: "EJ", avatarColor: "#e8b04a" },
  { id: "m5", name: "Sofia Martinez",   handle: "@sofiamom",      bio: "First time motherhood · still finding rhythm", initials: "SM", avatarColor: "#FFC1D6" },
];

/* ─── Types ────────────────────────────────────────────────────────────────── */

type PairingStep = "connect" | "searching" | "results" | "confirm" | "waiting" | "connected";

export interface PairingFlowProps {
  data: ScreenProps["data"];
  setData: ScreenProps["setData"];
  goHome: () => void;
  onBack: () => void;
}

/* ─── Shared background (matches RoleSelectScreen) ─────────────────────────── */

function PairingBg() {
  return (
    <>
      <div className="absolute inset-0" style={{ background: "#FFFBF3" }} />
      <svg
        className="absolute inset-0 size-full pointer-events-none"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 402 874"
        aria-hidden
      >
        <defs>
          <radialGradient
            cx="0"
            cy="0"
            gradientTransform="translate(201 290) rotate(90) scale(340 201)"
            gradientUnits="userSpaceOnUse"
            id="pair-bg"
            r="1"
          >
            <stop stopColor="#FFA0B9" stopOpacity="0.38" />
            <stop offset="1" stopColor="#FEE0E8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="201" cy="290" fill="url(#pair-bg)" rx="201" ry="340" />
      </svg>
    </>
  );
}

/* ─── Avatar ─────────────────────────────────────────────────────────────────  */

function Avatar({
  initials,
  size = 44,
  color = "#FFC1D6",
}: {
  initials: string;
  size?: number;
  color?: string;
}) {
  return (
    <div
      className="flex items-center justify-center rounded-full flex-shrink-0"
      style={{
        width: size,
        height: size,
        background: `${color}33`,
        border: `1.5px solid ${color}80`,
      }}
    >
      <span
        style={{
          fontSize: size * 0.36,
          color: "#355A2A",
          fontFamily: "'Quicksand:Bold', sans-serif",
          lineHeight: 1,
        }}
      >
        {initials}
      </span>
    </div>
  );
}

/* ─── Mother result card ──────────────────────────────────────────────────── */

function MotherCard({
  m,
  onConnect,
}: {
  m: MockMother;
  onConnect: () => void;
}) {
  return (
    <div
      className="flex items-center gap-3 rounded-[18px] p-4"
      style={{
        background: "rgba(255,255,255,0.60)",
        border: "1.5px solid rgba(255,255,255,0.80)",
        boxShadow: "0 2px 12px rgba(53,90,42,0.06)",
      }}
    >
      <Avatar initials={m.initials} size={46} color={m.avatarColor} />
      <div className="flex-1 min-w-0">
        <p
          style={{
            fontFamily: "'Quicksand:Bold', sans-serif",
            fontSize: 15,
            color: "#243A1E",
          }}
        >
          {m.name}
        </p>
        <p
          style={{
            fontFamily: "'Quicksand:Regular', sans-serif",
            fontSize: 13,
            color: "#688b55",
          }}
        >
          {m.handle}
        </p>
        <p
          style={{
            fontFamily: "'Quicksand:Regular', sans-serif",
            fontSize: 12,
            color: "#8A8F86",
            marginTop: 2,
          }}
        >
          {m.bio}
        </p>
      </div>
      <button
        onClick={onConnect}
        className="h-[34px] px-4 rounded-full text-[13px] flex-shrink-0 active:scale-95 transition-transform"
        style={{
          background: "#FFC1D6",
          color: "#355A2A",
          fontFamily: "'Quicksand:Bold', sans-serif",
        }}
      >
        Connect
      </button>
    </div>
  );
}

/* ─── Screen: Connect ────────────────────────────────────────────────────────  */

const CONNECT_SUB: Record<string, string> = {
  partner: "Connect to your partner to see how she's healing and offer gentle support.",
  parent:  "Connect to your daughter to stay gently informed about her wellbeing.",
  friend:  "Connect to your friend so you know when she might need you most.",
};

function ConnectScreen({
  role,
  query,
  phone,
  onQuery,
  onPhone,
  onSearch,
  onBack,
}: {
  role: RoleMeta;
  query: string;
  phone: string;
  onQuery: (v: string) => void;
  onPhone: (v: string) => void;
  onSearch: () => void;
  onBack: () => void;
}) {
  const disabled = !query.trim() && !phone.trim();

  return (
    <div className="absolute inset-0 flex flex-col px-6 pt-[118px] pb-[48px] overflow-y-auto">
      <p
        className="text-[14px] uppercase tracking-[1px]"
        style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#8A8F86" }}
      >
        Welcome to Mantra
      </p>
      <h1
        className="mt-2 text-[26px] leading-[31px] text-[#243A1E]"
        style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
      >
        Connect to someone you care about
      </h1>
      <p
        className="mt-2 text-[14px] leading-[20px] text-[#8A8F86]"
        style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
      >
        {CONNECT_SUB[role.id] ?? "Search for the person you're here to support."}
      </p>

      <div className="mt-8 flex flex-col gap-3">
        {/* Username */}
        <div>
          <label
            className="text-[13px] mb-1.5 block"
            style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#355A2A" }}
          >
            Username or handle
          </label>
          <input
            type="text"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="@username or full name"
            className="w-full h-[52px] rounded-[14px] pl-4 pr-4 text-[15px] outline-none"
            style={{
              background: "rgba(255,255,255,0.72)",
              border: "1.5px solid rgba(53,90,42,0.25)",
              color: "#355A2A",
              fontFamily: "'Quicksand:Medium', sans-serif",
            }}
          />
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 py-1">
          <div className="flex-1 h-px" style={{ background: "rgba(53,90,42,0.15)" }} />
          <span
            className="text-[12px]"
            style={{ color: "#688b55", fontFamily: "'Quicksand:Regular', sans-serif" }}
          >
            or
          </span>
          <div className="flex-1 h-px" style={{ background: "rgba(53,90,42,0.15)" }} />
        </div>

        {/* Phone */}
        <div>
          <label
            className="text-[13px] mb-1.5 block"
            style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#355A2A" }}
          >
            Phone number{" "}
            <span style={{ color: "#688b55", fontWeight: 400 }}>(optional)</span>
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => onPhone(e.target.value)}
            placeholder="+1 555 123 4567"
            className="w-full h-[52px] rounded-[14px] pl-4 pr-4 text-[15px] outline-none"
            style={{
              background: "rgba(255,255,255,0.72)",
              border: "1.5px solid rgba(53,90,42,0.25)",
              color: "#355A2A",
              fontFamily: "'Quicksand:Medium', sans-serif",
            }}
          />
        </div>

        <p
          className="text-[12px] text-center leading-snug pt-1"
          style={{ fontFamily: "'Quicksand:Regular', sans-serif", color: "#688b55" }}
        >
          We only show profiles of people who have enabled connection on Mantra.
        </p>
      </div>

      <div className="mt-auto pt-6 flex gap-3">
        <button
          onClick={onBack}
          className="h-[52px] flex-1 rounded-[40px] border-[1.5px] text-[16px]"
          style={{
            borderColor: "#355A2A",
            color: "#355A2A",
            background: "transparent",
            fontFamily: "'Quicksand:Bold', sans-serif",
          }}
        >
          Back
        </button>
        <button
          onClick={onSearch}
          disabled={disabled}
          className="h-[52px] flex-1 rounded-[40px] text-[16px] active:scale-[0.98] transition-transform"
          style={{
            background: "#FFC1D6",
            color: "#355A2A",
            fontFamily: "'Quicksand:Bold', sans-serif",
            opacity: disabled ? 0.4 : 1,
            cursor: disabled ? "default" : "pointer",
          }}
        >
          Find connection
        </button>
      </div>
    </div>
  );
}

/* ─── Screen: Searching ───────────────────────────────────────────────────── */

function SearchingScreen() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-7 px-8">
      <div className="relative flex items-center justify-center" style={{ width: 140, height: 140 }}>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 80 + i * 36,
              height: 80 + i * 36,
              border: "1.5px solid #FFC1D6",
            }}
            animate={{ scale: [1, 1.14, 1], opacity: [0.65, 0, 0.65] }}
            transition={{
              duration: 2.2,
              delay: i * 0.38,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
        <div
          className="relative z-10 flex items-center justify-center rounded-full"
          style={{ width: 72, height: 72, background: "rgba(255,193,214,0.18)" }}
        >
          <CrayonIcon name="flower" size={34} />
        </div>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.4 }}
        className="text-[19px] text-[#355A2A] text-center"
        style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
      >
        Finding connection…
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55, duration: 0.4 }}
        className="text-[14px] text-[#688b55] text-center -mt-4"
        style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
      >
        Searching Mantra's care network
      </motion.p>
    </div>
  );
}

/* ─── Screen: Results ─────────────────────────────────────────────────────── */

function ResultsScreen({
  results,
  query,
  role,
  onSelect,
  onBack,
}: {
  results: MockMother[];
  query: string;
  role: RoleMeta;
  onSelect: (m: MockMother) => void;
  onBack: () => void;
}) {
  const isSuggestion = !query.trim();

  return (
    <div className="absolute inset-0 flex flex-col px-6 pt-[98px] pb-[48px] overflow-y-auto">
      <p
        className="text-[14px] uppercase tracking-[1px] mb-2"
        style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#8A8F86" }}
      >
        {isSuggestion ? "Suggested connections" : "Search results"}
      </p>
      <h1
        className="text-[24px] leading-[29px] text-[#243A1E] mb-1"
        style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
      >
        {isSuggestion ? "Mothers on Mantra" : `Results for "${query}"`}
      </h1>
      <p
        className="text-[14px] text-[#8A8F86] mb-6"
        style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
      >
        Select the person you'd like to support as {role.label.toLowerCase()}.
      </p>

      <div className="flex flex-col gap-3">
        {results.length > 0 ? (
          results.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.3, ease: "easeOut" }}
            >
              <MotherCard m={m} onConnect={() => onSelect(m)} />
            </motion.div>
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 px-4"
          >
            <p
              className="text-[15px] text-[#355A2A] mb-2"
              style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
            >
              No one found by that name
            </p>
            <p
              className="text-[13px] text-[#688b55]"
              style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
            >
              Try a different username or phone number.
            </p>
          </motion.div>
        )}
      </div>

      <div className="mt-auto pt-6">
        <button
          onClick={onBack}
          className="w-full h-[52px] rounded-[40px] border-[1.5px] text-[16px]"
          style={{
            borderColor: "#355A2A",
            color: "#355A2A",
            background: "transparent",
            fontFamily: "'Quicksand:Bold', sans-serif",
          }}
        >
          ← Try a different search
        </button>
      </div>
    </div>
  );
}

/* ─── Screen: Confirm ─────────────────────────────────────────────────────── */

function ConfirmScreen({
  mother,
  role,
  onSend,
  onCancel,
}: {
  mother: MockMother;
  role: RoleMeta;
  onSend: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="absolute inset-0 flex flex-col px-6 pt-[98px] pb-[48px]">
      <p
        className="text-[14px] uppercase tracking-[1px] mb-2"
        style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#8A8F86" }}
      >
        Confirm connection
      </p>
      <h1
        className="text-[24px] leading-[29px] text-[#243A1E] mb-6"
        style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
      >
        Send connection request to {mother.name}?
      </h1>

      {/* Profile card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[22px] p-5 mb-4"
        style={{
          background: "rgba(255,255,255,0.62)",
          border: "1.5px solid rgba(255,193,214,0.45)",
          boxShadow: "0 4px 20px rgba(53,90,42,0.07)",
        }}
      >
        <div className="flex items-center gap-4 mb-4">
          <Avatar initials={mother.initials} size={56} color={mother.avatarColor} />
          <div>
            <p
              style={{
                fontFamily: "'Quicksand:Bold', sans-serif",
                fontSize: 17,
                color: "#243A1E",
              }}
            >
              {mother.name}
            </p>
            <p
              style={{
                fontFamily: "'Quicksand:Regular', sans-serif",
                fontSize: 14,
                color: "#688b55",
              }}
            >
              {mother.handle}
            </p>
            <p
              style={{
                fontFamily: "'Quicksand:Regular', sans-serif",
                fontSize: 13,
                color: "#8A8F86",
                marginTop: 2,
              }}
            >
              {mother.bio}
            </p>
          </div>
        </div>
        <div
          className="rounded-[14px] px-4 py-3"
          style={{ background: "rgba(53,90,42,0.06)" }}
        >
          <p
            className="text-[13px] text-[#355A2A] leading-snug"
            style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
          >
            You will be connected as her{" "}
            <strong style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}>
              {role.label}
            </strong>
            . She will receive your request and can accept or decline it.
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="rounded-[14px] px-4 py-3 mb-6"
        style={{
          background: "rgba(255,193,214,0.10)",
          border: "1px solid rgba(255,193,214,0.30)",
        }}
      >
        <p
          className="text-[12px] text-[#8A8F86] leading-snug"
          style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
        >
          🔒 Privacy: You'll only see what she chooses to share. Your data stays separate.
        </p>
      </motion.div>

      <div className="mt-auto flex gap-3">
        <button
          onClick={onCancel}
          className="h-[52px] flex-1 rounded-[40px] border-[1.5px] text-[16px]"
          style={{
            borderColor: "#355A2A",
            color: "#355A2A",
            background: "transparent",
            fontFamily: "'Quicksand:Bold', sans-serif",
          }}
        >
          Cancel
        </button>
        <button
          onClick={onSend}
          className="h-[52px] flex-1 rounded-[40px] text-[16px] active:scale-[0.98] transition-transform"
          style={{
            background: "#FFC1D6",
            color: "#355A2A",
            fontFamily: "'Quicksand:Bold', sans-serif",
          }}
        >
          Send request
        </button>
      </div>
    </div>
  );
}

/* ─── Screen: Waiting ─────────────────────────────────────────────────────── */

function WaitingScreen({ mother }: { mother: MockMother }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-8">
      {/* Orbit rings */}
      <div
        className="relative flex items-center justify-center"
        style={{ width: 130, height: 130 }}
      >
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 130,
            height: 130,
            border: "1.5px solid rgba(255,193,214,0.6)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 94,
            height: 94,
            border: "1px dashed rgba(53,90,42,0.25)",
          }}
          animate={{ rotate: -360 }}
          transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
        />
        <Avatar initials={mother.initials} size={60} color={mother.avatarColor} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center"
      >
        <p
          className="text-[21px] text-[#243A1E] mb-2"
          style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
        >
          Request sent
        </p>
        <p
          className="text-[15px] text-[#355A2A] mb-1"
          style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
        >
          Waiting for {mother.name} to accept
        </p>
        <p
          className="text-[13px] text-[#688b55]"
          style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
        >
          We'll let you know when she accepts your connection.
        </p>
      </motion.div>

      <motion.div
        className="flex items-center gap-2 px-4 py-2 rounded-full mt-2"
        style={{
          background: "rgba(255,193,214,0.18)",
          border: "1px solid rgba(255,193,214,0.40)",
        }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="w-[8px] h-[8px] rounded-full flex-shrink-0"
          style={{ background: "#FFC1D6" }}
        />
        <span
          className="text-[13px] text-[#355A2A]"
          style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
        >
          Waiting for acceptance…
        </span>
      </motion.div>
    </div>
  );
}

/* ─── Screen: Connected ───────────────────────────────────────────────────── */

function ConnectedScreen({
  mother,
  role,
  onContinue,
}: {
  mother: MockMother;
  role: RoleMeta;
  onContinue: () => void;
}) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-8 pb-[48px]">
      {/* Bloom success icon */}
      <motion.div
        initial={{ scale: 0.35, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 240, damping: 18 }}
        className="flex items-center justify-center rounded-full mb-6"
        style={{
          width: 96,
          height: 96,
          background: "rgba(255,193,214,0.18)",
          border: "2px solid #FFC1D6",
        }}
      >
        <CrayonIcon name="flower" size={48} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="text-center mb-5"
      >
        <p
          className="text-[23px] text-[#243A1E] mb-1"
          style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}
        >
          You are now connected
        </p>
        <p
          className="text-[16px] text-[#355A2A] mb-3"
          style={{ fontFamily: "'Quicksand:Medium', sans-serif" }}
        >
          to {mother.name}
        </p>
        <div
          className="inline-flex items-center gap-2 px-3 py-2 rounded-full"
          style={{
            background: `${role.accent}20`,
            border: `1px solid ${role.accent}70`,
          }}
        >
          <Avatar initials={mother.initials} size={26} color={mother.avatarColor} />
          <span
            className="text-[13px]"
            style={{
              color: "#355A2A",
              fontFamily: "'Quicksand:Bold', sans-serif",
            }}
          >
            {mother.handle}
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.48, duration: 0.4 }}
        className="rounded-[18px] p-4 mb-8 w-full"
        style={{
          background: "rgba(255,255,255,0.52)",
          border: "1px solid rgba(255,255,255,0.80)",
        }}
      >
        <p
          className="text-[13px] text-[#8A8F86] text-center leading-snug"
          style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}
        >
          As her{" "}
          <strong style={{ color: "#355A2A", fontFamily: "'Quicksand:Bold', sans-serif" }}>
            {role.label}
          </strong>
          , you'll see gentle updates and ways to support her — only what she chooses to share.
        </p>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.62, duration: 0.36 }}
        onClick={onContinue}
        className="w-full h-[56px] rounded-[40px] text-[17px] active:scale-[0.97] transition-transform"
        style={{
          background: "#FFC1D6",
          color: "#355A2A",
          fontFamily: "'Quicksand:Bold', sans-serif",
        }}
      >
        Enter your space →
      </motion.button>
    </div>
  );
}

/* ─── Main PairingFlow ────────────────────────────────────────────────────── */

export function PairingFlow({ data, setData, goHome, onBack }: PairingFlowProps) {
  const [step, setStep] = useState<PairingStep>("connect");
  const [dir, setDir] = useState(1);
  const [query, setQuery] = useState("");
  const [phone, setPhone] = useState("");
  const [results, setResults] = useState<MockMother[]>([]);
  const [selected, setSelected] = useState<MockMother | null>(null);

  const role = roleMeta(data.role);

  const advance = (next: PairingStep) => {
    setDir(1);
    setStep(next);
  };

  const retreat = (prev: PairingStep) => {
    setDir(-1);
    setStep(prev);
  };

  const handleSearch = () => {
    advance("searching");
    setTimeout(() => {
      const q = query.trim().toLowerCase().replace(/^@/, "");
      const matched = q
        ? MOCK_MOTHERS.filter(
            (m) =>
              m.name.toLowerCase().includes(q) ||
              m.handle.toLowerCase().replace(/^@/, "").includes(q)
          )
        : [];
      setResults(matched.length > 0 ? matched.slice(0, 4) : MOCK_MOTHERS.slice(0, 3));
      advance("results");
    }, 1600);
  };

  const handleSelect = (m: MockMother) => {
    setSelected(m);
    advance("confirm");
  };

  const handleSendRequest = () => {
    if (!selected) return;
    advance("waiting");
    setTimeout(() => {
      setData({ connectedTo: { name: selected.name, handle: selected.handle }, name: selected.name });
      advance("connected");
    }, 2500);
  };

  return (
    <div className="relative size-full overflow-hidden">
      <PairingBg />
      <AP mode="popLayout" custom={dir}>
        <motion.div
          key={step}
          className="absolute inset-0"
          custom={dir}
          initial={{ x: dir * 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: dir * -60, opacity: 0 }}
          transition={{ duration: 0.32, ease: "easeInOut" }}
        >
          {step === "connect" && (
            <ConnectScreen
              role={role}
              query={query}
              phone={phone}
              onQuery={setQuery}
              onPhone={setPhone}
              onSearch={handleSearch}
              onBack={onBack}
            />
          )}
          {step === "searching" && <SearchingScreen />}
          {step === "results" && (
            <ResultsScreen
              results={results}
              query={query}
              role={role}
              onSelect={handleSelect}
              onBack={() => retreat("connect")}
            />
          )}
          {step === "confirm" && selected && (
            <ConfirmScreen
              mother={selected}
              role={role}
              onSend={handleSendRequest}
              onCancel={() => retreat("results")}
            />
          )}
          {step === "waiting" && selected && <WaitingScreen mother={selected} />}
          {step === "connected" && selected && (
            <ConnectedScreen mother={selected} role={role} onContinue={goHome} />
          )}
        </motion.div>
      </AP>
    </div>
  );
}
