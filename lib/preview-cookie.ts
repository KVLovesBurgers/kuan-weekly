/** 週課試看 cookie。用 Web Crypto，middleware（Edge）與 server action 都能驗。 */

export const PREVIEW_COOKIE = "kw_preview";
export const PREVIEW_COOKIE_MAX_AGE = 60 * 60 * 24 * 90;

function secret() {
  return process.env.SESSION_SECRET || "dev-kuan-weekly-session-secret-please-change";
}

function bytesToHex(buf: ArrayBuffer) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function hmacHex(payload: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return bytesToHex(sig);
}

function b64urlEncode(s: string) {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

function b64urlDecode(s: string) {
  const pad = s.length % 4 === 0 ? "" : "=".repeat(4 - (s.length % 4));
  const bin = atob(s.replaceAll("-", "+").replaceAll("_", "/") + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function signPreviewCookie(email: string, exp = Date.now() + PREVIEW_COOKIE_MAX_AGE * 1000) {
  const payload = `pv|${email}|${exp}`;
  const sig = await hmacHex(payload);
  return b64urlEncode(`${payload}.${sig}`);
}

/** 簽章不對、過期、或只是把 kw_sample 的 "1" 貼過來，都回 null。 */
export async function readPreviewCookie(raw: string | undefined | null): Promise<{ email: string } | null> {
  if (!raw || raw === "1") return null;
  let decoded = "";
  try {
    decoded = b64urlDecode(raw);
  } catch {
    return null;
  }
  const i = decoded.lastIndexOf(".");
  if (i <= 0) return null;
  const payload = decoded.slice(0, i);
  const sig = decoded.slice(i + 1);
  const expect = await hmacHex(payload);
  if (!safeEqual(sig, expect)) return null;
  const parts = payload.split("|");
  if (parts.length !== 3 || parts[0] !== "pv") return null;
  const email = parts[1] ?? "";
  const exp = Number(parts[2]);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !Number.isFinite(exp) || exp < Date.now()) return null;
  return { email };
}
