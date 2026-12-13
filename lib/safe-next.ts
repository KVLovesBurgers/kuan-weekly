/** Allowed post-login redirects (same-origin path only). */
const ALLOWED = new Set(["/", "/subscribe", "/dashboard"]);

export function safeNextPath(raw: unknown): string {
  if (typeof raw !== "string") return "/dashboard";
  const next = raw.trim();
  if (!next.startsWith("/") || next.startsWith("//") || next.includes("://") || next.includes("\\")) {
    return "/dashboard";
  }
  const noHash = next.split("#")[0];
  const path = noHash.split("?")[0];
  if (!ALLOWED.has(path)) return "/dashboard";
  if (path === "/") return "/";
  if (path !== "/subscribe") return path;
  const offer = new URLSearchParams(noHash.slice(path.length + 1)).get("offer");
  return offer === "combo" ? "/subscribe?offer=combo" : "/subscribe";
}
