/**
 * Vercel serverless function: drafts the SOS "Write it for me" message.
 *
 * The Anthropic API key stays on the server (set ANTHROPIC_API_KEY in the
 * Vercel project's environment variables). Never expose it to the browser with
 * a VITE_ prefix. Without a key this returns 503 and the app falls back to its
 * built-in local drafts, so the flow still works.
 *
 * Not yet in place: rate limiting. Before a public launch, add a limit per
 * visitor (for example with Vercel's firewall rules or a KV store) so the key
 * can't be used to run up costs.
 */
import Anthropic from "@anthropic-ai/sdk";

const MOODS = ["overwhelmed", "stressed", "tired", "balanced", "bright"] as const;
const SLEEP = ["low", "okay", "good"] as const;
const BODY = ["tense", "a little tense", "relaxed"] as const;

const SYSTEM =
  "You are a warm, compassionate assistant helping a postpartum mother communicate her emotional needs to someone she trusts. Write a short, honest, non-dramatic message she can send right now. Use the recipient's name to open. Write in first person as the mother. Do not mention diagnosis, clinical terms, or the app. Keep it under 60 words. No quotation marks. No subject line. Sound like a real text message, not a formal letter.";

// The model the prototype already used; change it here if you want another.
const MODEL = "claude-sonnet-4-6";

function cleanName(v: unknown, fallback: string) {
  if (typeof v !== "string") return fallback;
  const s = v.replace(/[\r\n\t]+/g, " ").trim().slice(0, 60);
  return s || fallback;
}

function pick<T extends string>(v: unknown, allowed: readonly T[], fallback: T): T {
  return typeof v === "string" && (allowed as readonly string[]).includes(v) ? (v as T) : fallback;
}

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return json(503, { error: "not_configured" });
  }

  let input: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 2_000) return json(413, { error: "too_large" });
    input = JSON.parse(raw);
  } catch {
    return json(400, { error: "bad_json" });
  }

  const recipient = cleanName(input.recipient, "");
  if (!recipient) return json(400, { error: "missing_recipient" });
  const name = cleanName(input.name, "Mom");
  const weeksNum = Number(input.weeks);
  const weeks = Number.isFinite(weeksNum) ? Math.min(Math.max(Math.round(weeksNum), 1), 104) : 6;
  const mood = pick(input.mood, MOODS, "overwhelmed");
  const sleep = pick(input.sleep, SLEEP, "low");
  const body = pick(input.body, BODY, "tense");

  const user = `Write a message to ${recipient}. The mother's name is ${name}. She is ${weeks} weeks postpartum. Today her mood check-in flagged: ${mood}. Her sleep was ${sleep}. Her body feeling was ${body}. She opened the support screen, which means she is reaching out for help.`;

  try {
    const client = new Anthropic();
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 1000,
      system: SYSTEM,
      messages: [{ role: "user", content: user }],
    });

    if (response.stop_reason === "refusal") {
      return json(502, { error: "declined" });
    }
    const text = response.content
      .map((block) => (block.type === "text" ? block.text : ""))
      .join("")
      .trim();
    if (!text) return json(502, { error: "empty" });
    return json(200, { text });
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) return json(429, { error: "rate_limited" });
    if (err instanceof Anthropic.APIError) return json(502, { error: "upstream" });
    return json(500, { error: "failed" });
  }
}

export function GET() {
  return json(405, { error: "method_not_allowed" });
}
