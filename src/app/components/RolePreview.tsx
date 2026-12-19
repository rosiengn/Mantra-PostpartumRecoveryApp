import { motion } from "motion/react";
import { Check, X } from "lucide-react";
import { ROLES, type Role } from "../lib/roles";
import { CrayonIcon } from "./CrayonIcon";

const BG = "#e2ecc9";
const GREEN = "#3f5932";

/**
 * Role-preview selection screen.
 *
 * A soft, card-based chooser that lets anyone experience Mantra through a
 * different relationship lens (Mother / Partner / Parent / Friend). Picking a
 * role only re-frames copy and tone across the app — never the layout.
 */
export function RolePreview({
  current,
  onSelect,
  onClose,
}: {
  current: Role;
  onSelect: (r: Role) => void;
  onClose: () => void;
}) {
  return (
    <motion.div
      className="absolute inset-0 z-[70] flex flex-col"
      style={{ background: BG }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
    >
      {/* soft pink glow to match the app background */}
      <svg className="absolute inset-0 size-full pointer-events-none" fill="none" preserveAspectRatio="none" viewBox="0 0 402 874" aria-hidden>
        <defs>
          <radialGradient cx="0" cy="0" gradientTransform="translate(201 300) rotate(90) scale(360 201)" gradientUnits="userSpaceOnUse" id="rp-grad" r="1">
            <stop stopColor="#FFA0B9" stopOpacity="0.5" />
            <stop offset="1" stopColor="#FEE0E8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="201" cy="300" fill="url(#rp-grad)" rx="201" ry="360" />
      </svg>

      <div className="relative flex-1 overflow-y-auto px-6 pt-[64px] pb-[40px]">
        {/* close */}
        <button
          onClick={onClose}
          className="absolute right-5 top-[60px] flex h-9 w-9 items-center justify-center rounded-full bg-white/70 active:scale-95"
          aria-label="Close"
        >
          <X size={18} color={GREEN} />
        </button>

        <p className="text-[14px] uppercase tracking-[1px]" style={{ fontFamily: "'Quicksand:SemiBold', sans-serif", color: "#6b7a4a" }}>
          Care network
        </p>
        <h1 className="mt-1.5 text-[26px] leading-[30px] text-[#1f1f1f]" style={{ fontFamily: "'Quicksand:Bold', sans-serif" }}>
          See how Mantra works for others
        </h1>
        <p className="mt-2 text-[14px] leading-[20px] text-[#4f4f4f]" style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}>
          Mantra isn&rsquo;t just for one person. Preview how it feels for everyone in the circle of care.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          {ROLES.map((r) => {
            const active = r.id === current;
            return (
              <button
                key={r.id}
                onClick={() => onSelect(r.id)}
                className="flex items-start gap-3 rounded-[18px] p-4 text-left transition-all active:scale-[0.98]"
                style={{
                  background: active ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.45)",
                  border: `1.5px solid ${active ? r.accent : "rgba(255,255,255,0.6)"}`,
                  boxShadow: "0px 2px 10px rgba(71,22,22,0.06)",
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
                      <span className="rounded-full px-2 py-0.5 text-[11px]" style={{ background: "rgba(119,133,56,0.15)", color: GREEN, fontFamily: "'Quicksand:SemiBold', sans-serif" }}>
                        You
                      </span>
                    )}
                    {active && (
                      <span className="ml-auto flex h-[20px] w-[20px] items-center justify-center rounded-full" style={{ background: r.accent }}>
                        <Check size={13} strokeWidth={3} color="#fff" />
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[13px] leading-[18px] text-[#4f4f4f]" style={{ fontFamily: "'Quicksand:Regular', sans-serif" }}>
                    {r.blurb}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-[17px]" style={{ fontFamily: "'Quicksand:Medium', sans-serif", color: "#6b7a4a" }}>
                    {r.preview}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
