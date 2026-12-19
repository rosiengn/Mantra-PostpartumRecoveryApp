import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, MessageCircle, Bookmark, BadgeCheck } from "lucide-react";
import { CrayonIcon } from "./CrayonIcon";
import { type Role, roleMeta, SUPPORT_COPY } from "../lib/roles";

// ─── design tokens — identical to InsightsScreen ─────────────────────────────
const SAGE        = "#778538";
const SAGE_LIGHT  = "#6f7a3c";
const BLUSH       = "#ffa8ca";
const CREAM       = "#fffaf2";
const CARD_SHADOW = "0 2px 12px rgba(119,133,56,0.12)";

const TOPIC_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  Recovery:      { bg: "rgba(255,168,202,0.18)", text: "#b25b7f", border: "#ffa8ca" },
  Feeding:       { bg: "rgba(119,133,56,0.12)",  text: SAGE,      border: SAGE_LIGHT },
  Emotions:      { bg: "rgba(130,87,179,0.12)",  text: "#7a4fae", border: "#c9b0e0" },
  Relationships: { bg: "rgba(255,200,100,0.18)", text: "#9a6a20", border: "#f5c866" },
  Sleep:         { bg: "rgba(78,160,200,0.15)",  text: "#2e7aa0", border: "#90cce0" },
  Tips:          { bg: "rgba(80,180,130,0.15)",  text: "#2a7a5a", border: "#80c8a8" },
  Diet:          { bg: "rgba(255,140,80,0.15)",  text: "#a85020", border: "#f5a070" },
  default:       { bg: "rgba(119,133,56,0.1)",   text: SAGE,      border: SAGE_LIGHT },
};

function topicStyle(t: string) {
  return TOPIC_COLORS[t] ?? TOPIC_COLORS.default;
}

// ─── Types ────────────────────────────────────────────────────────────────────
type SupportTab = "foryou" | "topics" | "post" | "saved";

interface Post {
  id: string;
  author: string;
  isAnonymous: boolean;
  timeAgo: string;
  body: string;
  topic: string;
  relates: number;
  replies: number;
  saved: boolean;
  avatarColor: string;
  avatarInitial?: string;
  /** platform safety/trust layer — true when the Mantra team has reviewed the
   *  post for medical safety and appropriateness (not a user endorsement). */
  verified?: boolean;
}

// ─── Seed data ────────────────────────────────────────────────────────────────
const INITIAL_POSTS: Post[] = [
  {
    id: "1",
    author: "Anonymous",
    isAnonymous: true,
    timeAgo: "2h ago",
    body: "Does anyone else cry for no reason at 3am? I feel so lost in my own body right now",
    topic: "Emotions",
    relates: 42,
    replies: 18,
    saved: false,
    avatarColor: "#e8d5f5",
  },
  {
    id: "2",
    author: "Rachel",
    isAnonymous: false,
    timeAgo: "2h ago",
    body: "Week 3 and cluster feeding is STILL happening. My midwife said it can go until week 6. Staying strong but wow.",
    topic: "Feeding",
    relates: 42,
    replies: 18,
    saved: false,
    avatarColor: "#ffd8e8",
    avatarInitial: "R",
    verified: true,
  },
  {
    id: "3",
    author: "Anonymous",
    isAnonymous: true,
    timeAgo: "2 days ago",
    body: "Finally told my partner I was struggling and they just held me. No fixing, no advice. That's all I needed.",
    topic: "Relationships",
    relates: 134,
    replies: 47,
    saved: false,
    avatarColor: "#d5eef5",
  },
  {
    id: "4",
    author: "Maya",
    isAnonymous: false,
    timeAgo: "3h ago",
    body: "Reminder: a shower counts as self-care. A walk around the block counts. Eating a real meal counts. You're doing more than you think.",
    topic: "Tips",
    relates: 89,
    replies: 12,
    saved: false,
    avatarColor: "#d5f5e0",
    avatarInitial: "M",
    verified: true,
  },
  {
    id: "5",
    author: "Anonymous",
    isAnonymous: true,
    timeAgo: "1 day ago",
    body: "My baby finally slept 4 hours in a row. I cried. I am so tired but so in love.",
    topic: "Sleep",
    relates: 201,
    replies: 34,
    saved: false,
    avatarColor: "#f5f0d5",
  },
];

// ─── Section label — matches Insights "KEY TRENDS" / "WHAT TO EXPECT" style ──
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-[13px] uppercase tracking-[0.7px]"
      style={{ color: SAGE_LIGHT, fontFamily: "'Quicksand:Bold',sans-serif" }}
    >
      {children}
    </p>
  );
}

// ─── Avatar ───────────────────────────────────────────────────────────────────
function Avatar({ post }: { post: Post }) {
  return (
    <div
      className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center"
      style={{ background: post.isAnonymous ? "rgba(200,180,220,0.35)" : post.avatarColor }}
    >
      {post.isAnonymous ? (
        <CrayonIcon name="invisible" size={20} color="#8257b3" />
      ) : (
        <span
          className="text-[16px]"
          style={{ color: SAGE, fontFamily: "'Quicksand:Bold',sans-serif", fontWeight: 700 }}
        >
          {post.avatarInitial}
        </span>
      )}
    </div>
  );
}

// ─── Topic badge ──────────────────────────────────────────────────────────────
function TopicBadge({ topic }: { topic: string }) {
  const s = topicStyle(topic);
  return (
    <span
      className="text-[13px] rounded-full px-2 py-0.5 shrink-0"
      style={{
        background: s.bg,
        color: s.text,
        border: `1px solid ${s.border}`,
        fontFamily: "'Quicksand:SemiBold',sans-serif",
        fontWeight: 600,
      }}
    >
      {topic}
    </span>
  );
}

// ─── Verified badge — platform trust/safety layer (not user endorsement) ──────
// Soft-green pill with a subtle check. Tap to reveal a short clarifying tooltip.
const TRUST_GREEN = "#2a7a5a";

function VerifiedBadge() {
  const [open, setOpen] = useState(false);

  return (
    <span className="relative inline-flex shrink-0">
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen((o) => !o);
        }}
        className="inline-flex items-center gap-1 rounded-full pl-1 pr-2 py-0.5 transition-all active:scale-95"
        style={{ background: "rgba(80,180,130,0.16)", border: "1px solid #80c8a8" }}
        aria-label="Verified by Mantra team — reviewed for safety"
        aria-expanded={open}
      >
        <BadgeCheck size={14} color={TRUST_GREEN} strokeWidth={2.25} />
        <span
          className="text-[13px] leading-none"
          style={{ color: TRUST_GREEN, fontFamily: "'Quicksand:SemiBold',sans-serif", fontWeight: 600 }}
        >
          Verified
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.span
            initial={{ opacity: 0, y: -4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute left-0 top-[calc(100%+6px)] z-20 w-[208px] rounded-[12px] px-3 py-2"
            style={{
              background: CREAM,
              border: "1px solid #80c8a8",
              boxShadow: "0 4px 14px rgba(42,122,90,0.16)",
            }}
            role="tooltip"
          >
            <span
              className="block text-[13px] leading-[1.5]"
              style={{ color: TRUST_GREEN, fontFamily: "'Quicksand:Regular',sans-serif" }}
            >
              Reviewed by the Mantra team for safety — not medical advice or a user
              endorsement.
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

// ─── Post card — matches Insights card style ──────────────────────────────────
function PostCard({
  post,
  showSaved,
  onToggleSave,
  onToggleRelate,
}: {
  post: Post;
  showSaved?: boolean;
  onToggleSave: (id: string) => void;
  onToggleRelate: (id: string) => void;
}) {
  const [localRelated, setLocalRelated] = useState(false);

  const handleRelate = () => setLocalRelated((v) => !v);

  return (
    <div
      className="rounded-[20px] p-4 flex flex-col gap-3 backdrop-blur-[14px]"
      style={{
        background: "rgba(255,255,255,0.52)",
        boxShadow: "0 4px 24px rgba(63,89,50,0.08), inset 0 1px 0 rgba(255,255,255,0.72)",
        border: "1px solid rgba(255,255,255,0.60)",
      }}
    >
      {/* header */}
      <div className="flex items-center gap-3">
        <Avatar post={post} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="text-[13px] truncate" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#2a3a0a" }}>
              {post.author}
            </p>
            {post.verified && <VerifiedBadge />}
          </div>
          <p className="text-[13px]" style={{ fontFamily: "'Quicksand:Light',sans-serif", color: "#888" }}>
            {post.timeAgo}
          </p>
        </div>
        <TopicBadge topic={post.topic} />
      </div>

      {/* body */}
      <p
        className="text-[13px] leading-[1.65]"
        style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#3f5932" }}
      >
        {post.body}
      </p>

      {/* action row */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleRelate}
          className="flex items-center gap-1.5 transition-all active:scale-90"
        >
          <Heart
            size={14}
            style={{ color: localRelated ? "#d56a93" : SAGE_LIGHT }}
            fill={localRelated ? "#d56a93" : "none"}
          />
          <span
            className="text-[13px]"
            style={{ color: localRelated ? "#d56a93" : SAGE_LIGHT, fontFamily: "'Quicksand:Regular',sans-serif" }}
          >
            {post.relates + (localRelated ? 1 : 0)} relate
          </span>
        </button>

        <button className="flex items-center gap-1.5">
          <MessageCircle size={14} style={{ color: SAGE_LIGHT }} />
          <span
            className="text-[13px]"
            style={{ color: SAGE_LIGHT, fontFamily: "'Quicksand:Regular',sans-serif" }}
          >
            {post.replies} replies
          </span>
        </button>

        <div className="flex-1" />

        <button
          onClick={() => onToggleSave(post.id)}
          className="flex items-center gap-1 transition-all active:scale-90"
        >
          <Bookmark
            size={14}
            style={{ color: post.saved ? BLUSH : SAGE_LIGHT }}
            fill={post.saved ? BLUSH : "none"}
          />
          <span
            className="text-[13px]"
            style={{ color: post.saved ? "#b25b7f" : SAGE_LIGHT, fontFamily: "'Quicksand:Regular',sans-serif" }}
          >
            {showSaved ? "Saved" : post.saved ? "Saved" : "Save"}
          </span>
        </button>
      </div>
    </div>
  );
}

// ─── Verified explainer — persistent note describing what the badge means ─────
function VerifiedNote() {
  return (
    <div
      className="flex items-start gap-2.5 rounded-[14px] px-3.5 py-3"
      style={{ background: "rgba(80,180,130,0.22)", border: "1px solid #80c8a8" }}
    >
      <BadgeCheck size={18} color={TRUST_GREEN} strokeWidth={2.25} className="shrink-0 mt-0.5" />
      <div>
        <p className="text-[13px]" style={{ color: TRUST_GREEN, fontFamily: "'Quicksand:Bold',sans-serif", fontWeight: 700 }}>
          What does “Verified” mean?
        </p>
        <p className="text-[13px] mt-0.5 leading-[1.5]" style={{ color: TRUST_GREEN, fontFamily: "'Quicksand:Regular',sans-serif" }}>
          Posts with this badge have been reviewed by the Mantra team for safety. It&rsquo;s not medical advice or a user endorsement.
        </p>
      </div>
    </div>
  );
}

// ─── FOR YOU tab ──────────────────────────────────────────────────────────────
const CIRCLE = [
  { name: "Abu", status: "Checked in 2h ago",       avatarSrc: "https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtYW4lMjBwb3J0cmFpdCUyMHByb2ZpbGV8ZW58MXx8fHwxNzgxNjM5NTcwfDA&ixlib=rb-4.1.0&q=80&w=400" },
  { name: "Mom", status: "Hasn't seen your update", avatarSrc: "https://images.unsplash.com/photo-1629540266304-fff9c67b7660?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWRkbGUlMjBhZ2VkJTIwd29tYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3ODE2Mzk3MDN8MA&ixlib=rb-4.1.0&q=80&w=400" },
];

function ForYouTab({
  posts,
  onToggleSave,
  onToggleRelate,
}: {
  posts: Post[];
  onToggleSave: (id: string) => void;
  onToggleRelate: (id: string) => void;
}) {
  return (
    <div className="px-4 pt-4 pb-[116px] space-y-5">
      {/* Your circle */}
      <div className="space-y-3">
        <p className="text-[16px]" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: "#2a3a0a", fontWeight: 600 }}>
          Your circle
        </p>
        <div className="flex gap-3">
          {CIRCLE.map((c) => (
            <button
              key={c.name}
              className="w-[72px] flex flex-col items-center gap-1.5 transition-all active:scale-[0.97]"
            >
              <img
                src={c.avatarSrc}
                alt={c.name}
                className="w-14 h-14 rounded-full object-cover"
              />
              <p className="text-[13px] text-center w-full" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#2a3a0a", fontWeight: 700 }}>
                {c.name}
              </p>
            </button>
          ))}

          {/* Add to circle — dashed circle with a plus, matching the homepage */}
          <button
            className="w-[72px] flex flex-col items-center gap-1.5 transition-all active:scale-[0.97]"
            aria-label="Add to your circle"
          >
            <span className="w-14 h-14 rounded-full border-2 border-dashed flex items-center justify-center" style={{ borderColor: "#a3b06a" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6f7a3c" strokeWidth="2" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
            <p className="text-[13px] text-center w-full" style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#6f7a3c", fontWeight: 700 }}>
              Add
            </p>
          </button>
        </div>
      </div>

      {/* Our community */}
      <div className="space-y-3">
        <p className="text-[16px]" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: "#2a3a0a", fontWeight: 600 }}>
          Our community
        </p>
        <VerifiedNote />
        {posts.map((p) => (
          <PostCard key={p.id} post={p} onToggleSave={onToggleSave} onToggleRelate={onToggleRelate} />
        ))}
      </div>
    </div>
  );
}

// ─── TOPICS tab ───────────────────────────────────────────────────────────────
const ALL_TOPICS = ["All", "Emotions", "Recovery", "Feeding", "Tips", "Relationships", "Sleep", "Diet"];

function TopicsTab({
  posts,
  onToggleSave,
  onToggleRelate,
}: {
  posts: Post[];
  onToggleSave: (id: string) => void;
  onToggleRelate: (id: string) => void;
}) {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? posts : posts.filter((p) => p.topic === active);

  return (
    <div className="px-4 pt-4 pb-[116px] space-y-4">
      {/* Topic filter pills — Insights stage-pill style */}
      <div className="flex flex-wrap gap-2">
        {ALL_TOPICS.map((t) => {
          const isActive = active === t;
          const s = topicStyle(t);
          return (
            <button
              key={t}
              onClick={() => setActive(t)}
              className="rounded-full px-3 py-1 text-[13px] transition-all duration-200"
              style={{
                background: isActive ? (t === "All" ? SAGE : s.bg) : "rgba(119,133,56,0.1)",
                color: isActive ? (t === "All" ? "#fff" : s.text) : SAGE,
                border: `1.5px solid ${isActive ? (t === "All" ? SAGE : s.border) : "rgba(119,133,56,0.25)"}`,
                fontFamily: "'Quicksand:SemiBold',sans-serif",
                fontWeight: 600,
              }}
            >
              {t}
            </button>
          );
        })}
      </div>

      {/* Feed */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <CrayonIcon name="flower" size={36} />
            <p className="text-[13px] text-center" style={{ color: "#888", fontFamily: "'Quicksand:Regular',sans-serif" }}>
              No posts in this topic yet. Be the first to share.
            </p>
          </div>
        ) : (
          filtered.map((p) => (
            <PostCard key={p.id} post={p} onToggleSave={onToggleSave} onToggleRelate={onToggleRelate} />
          ))
        )}
      </div>
    </div>
  );
}

// ─── POST tab — Insights card style ──────────────────────────────────────────
const POST_TOPICS = ["Emotions", "Recovery", "Feeding", "Tips", "Relationships", "Sleep", "Diet"];

function PostTab({ onPosted }: { onPosted: (p: Post) => void }) {
  const [postAs, setPostAs] = useState<"anon" | "named">("anon");
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [body, setBody] = useState("");

  const handleShare = () => {
    if (!body.trim()) return;
    const newPost: Post = {
      id: Date.now().toString(),
      author: postAs === "anon" ? "Anonymous" : "Cindy",
      isAnonymous: postAs === "anon",
      timeAgo: "Just now",
      body: body.trim(),
      topic: selectedTopic ?? "Tips",
      relates: 0,
      replies: 0,
      saved: false,
      avatarColor: postAs === "anon" ? "rgba(200,180,220,0.35)" : "#ffd8e8",
      avatarInitial: postAs === "anon" ? undefined : "C",
    };
    onPosted(newPost);
    setBody("");
    setSelectedTopic(null);
  };

  return (
    <div className="px-4 pt-4 pb-[116px] space-y-4">
      <p className="text-[13px]" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#888" }}>
        Your post is a safe space. Choose how you appear.
      </p>

      {/* POST AS */}
      <div className="rounded-[20px] p-4 space-y-3" style={{ background: "linear-gradient(106deg, #fffadd 0%, #f8f1f0 100%)", boxShadow: CARD_SHADOW }}>
        <SectionLabel>Post as</SectionLabel>
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: "anon" as const, label: "Anonymous", sub: "No one sees your name" },
            { id: "named" as const, label: "As Cindy", sub: "Show first name only" },
          ].map(({ id, label, sub }) => {
            const isActive = postAs === id;
            return (
              <button
                key={id}
                onClick={() => setPostAs(id)}
                className="rounded-[16px] p-3 flex flex-col items-center gap-2 transition-all active:scale-[0.97]"
                style={{
                  background: isActive ? (id === "anon" ? "rgba(255,168,202,0.18)" : "rgba(119,133,56,0.12)") : "#fff",
                  border: `2px solid ${isActive ? (id === "anon" ? BLUSH : SAGE) : "rgba(119,133,56,0.15)"}`,
                  boxShadow: isActive ? CARD_SHADOW : "none",
                }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: id === "anon" ? "rgba(200,180,220,0.3)" : "rgba(119,133,56,0.15)" }}
                >
                  {id === "anon" ? (
                    <CrayonIcon name="invisible" size={20} color="#8257b3" />
                  ) : (
                    <span className="text-[16px]" style={{ color: SAGE, fontFamily: "'Quicksand:Bold',sans-serif", fontWeight: 700 }}>C</span>
                  )}
                </div>
                <p className="text-[14px]" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: "#2a3a0a" }}>
                  {label}
                </p>
                <p className="text-[13px] text-center" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#888" }}>
                  {sub}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* TOPIC */}
      <div className="rounded-[20px] p-4 space-y-3" style={{ background: "linear-gradient(135deg, #fffaf2 0%, #f4f6ee 100%)", boxShadow: CARD_SHADOW }}>
        <SectionLabel>Topic</SectionLabel>
        <div className="flex flex-wrap gap-2">
          {POST_TOPICS.map((t) => {
            const isActive = selectedTopic === t;
            const s = topicStyle(t);
            return (
              <button
                key={t}
                onClick={() => setSelectedTopic(isActive ? null : t)}
                className="rounded-full px-3 py-1.5 text-[13px] transition-all duration-200"
                style={{
                  background: isActive ? s.bg : "rgba(119,133,56,0.08)",
                  color: isActive ? s.text : SAGE,
                  border: `1.5px solid ${isActive ? s.border : "rgba(119,133,56,0.2)"}`,
                  fontFamily: "'Quicksand:SemiBold',sans-serif",
                  fontWeight: isActive ? 700 : 500,
                }}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* TEXT INPUT */}
      <div className="rounded-[20px] p-4 space-y-3" style={{ background: "linear-gradient(135deg, #fffaf2 0%, #f4f6ee 100%)", boxShadow: CARD_SHADOW }}>
        <SectionLabel>What&rsquo;s on your mind?</SectionLabel>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write freely – this community gets it..."
          rows={5}
          className="w-full resize-none rounded-[12px] p-3 text-[13px] outline-none"
          style={{
            background: "#fff",
            border: `1.5px solid rgba(119,133,56,0.2)`,
            fontFamily: "'Quicksand:Regular',sans-serif",
            color: "#2a3a0a",
          }}
        />
      </div>

      {/* SHARE button — matches Mantra primary button style */}
      <button
        onClick={handleShare}
        disabled={!body.trim()}
        className="w-full rounded-[40px] h-12 transition-all active:scale-[0.98]"
        style={{
          background: body.trim() ? BLUSH : "rgba(255,168,202,0.4)",
          color: body.trim() ? SAGE : "#aaa",
          fontFamily: "'Quicksand:Bold',sans-serif",
          fontSize: 14,
          fontWeight: 700,
        }}
      >
        Share with the community
      </button>

      <p className="text-center text-[13px]" style={{ color: "#999", fontFamily: "'Quicksand:Regular',sans-serif" }}>
        All posts are reviewed by our moderation team before going live.
      </p>
    </div>
  );
}

// ─── SAVED tab ────────────────────────────────────────────────────────────────
function SavedTab({
  posts,
  onToggleSave,
  onToggleRelate,
}: {
  posts: Post[];
  onToggleSave: (id: string) => void;
  onToggleRelate: (id: string) => void;
}) {
  const saved = posts.filter((p) => p.saved);

  return (
    <div className="px-4 pt-4 pb-[116px] space-y-3">
      {saved.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <CrayonIcon name="flower" size={40} />
          <p className="text-[16px]" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: "#2a3a0a" }}>
            Nothing saved yet
          </p>
          <p className="text-[14px] text-center px-8" style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#888" }}>
            Tap Save on any post to keep it here for later.
          </p>
        </div>
      ) : (
        saved.map((p) => (
          <PostCard key={p.id} post={p} showSaved onToggleSave={onToggleSave} onToggleRelate={onToggleRelate} />
        ))
      )}
    </div>
  );
}

// ─── Main SupportScreen ───────────────────────────────────────────────────────
export function SupportScreen({ role = "mother", onSwitchRole }: { role?: Role; onSwitchRole?: () => void }) {
  const [tab, setTab] = useState<SupportTab>("foryou");
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const rm = roleMeta(role);

  const TABS: { id: SupportTab; label: string }[] = [
    { id: "foryou", label: "For you" },
    { id: "topics", label: "Topics" },
    { id: "post",   label: "Post" },
    { id: "saved",  label: "Saved" },
  ];

  const toggleSave = (id: string) =>
    setPosts((ps) => ps.map((p) => (p.id === id ? { ...p, saved: !p.saved } : p)));

  const toggleRelate = (id: string) =>
    setPosts((ps) => ps.map((p) => (p.id === id ? { ...p } : p)));

  const addPost = (p: Post) => {
    setPosts((ps) => [p, ...ps]);
    setTab("foryou");
  };

  return (
    <motion.div
      className="relative w-full h-full overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      style={{ background: "transparent" }}
    >
      {/* ── Sticky header — matches InsightsScreen sticky header exactly ── */}
      <div
        className="sticky top-0 z-10 px-4 pt-[60px] pb-3 backdrop-blur-md"
        style={{ background: "rgba(244,246,238,0.55)" }}
      >
        <h1
          className="text-[26px]"
          style={{ fontFamily: "'Quicksand:Bold',sans-serif", color: "#2a3a0a" }}
        >
          Support
        </h1>
        <p
          className="text-[13px] mt-0.5 mb-2"
          style={{ fontFamily: "'Quicksand:Regular',sans-serif", color: "#5b5b5b" }}
        >
          {SUPPORT_COPY[role].sub}
        </p>

        {/* care-network role indicator */}
        {onSwitchRole && (
          <button
            onClick={onSwitchRole}
            className="mb-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 active:scale-95"
            style={{ background: `${rm.accent}26`, border: `1px solid ${rm.accent}` }}
          >
            <span className="text-[13px] leading-none">{rm.emoji}</span>
            <span className="text-[13px] leading-none" style={{ fontFamily: "'Quicksand:SemiBold',sans-serif", color: "#2a3a0a" }}>
              Viewing as: {rm.label} · Switch
            </span>
          </button>
        )}

        {/* Tab pill bar — same style as Insights Trends/Stage Guide tabs */}
        <div className="flex items-center gap-2">
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className="rounded-full px-4 py-1.5 text-[14px] transition-all duration-200"
              style={{
                background: tab === id ? SAGE : "rgba(119,133,56,0.15)",
                color: tab === id ? "#fff" : SAGE,
                fontFamily: "'Quicksand:SemiBold',sans-serif",
                fontWeight: tab === id ? 700 : 500,
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Tab content ── */}
      <AnimatePresence mode="popLayout">
        {tab === "foryou" && (
          <motion.div key="foryou" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}>
            <ForYouTab posts={posts} onToggleSave={toggleSave} onToggleRelate={toggleRelate} />
          </motion.div>
        )}
        {tab === "topics" && (
          <motion.div key="topics" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}>
            <TopicsTab posts={posts} onToggleSave={toggleSave} onToggleRelate={toggleRelate} />
          </motion.div>
        )}
        {tab === "post" && (
          <motion.div key="post" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}>
            <PostTab onPosted={addPost} />
          </motion.div>
        )}
        {tab === "saved" && (
          <motion.div key="saved" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}>
            <SavedTab posts={posts} onToggleSave={toggleSave} onToggleRelate={toggleRelate} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
