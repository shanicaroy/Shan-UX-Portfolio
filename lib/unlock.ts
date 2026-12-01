/**
 * Browser side of the project lock: sends the typed password to /api/unlock,
 * which checks it on the server. The password itself is never in the site's code.
 */
export type UnlockResult = "ok" | "wrong" | "limited" | "unavailable";

export async function unlockProjects(password: string): Promise<UnlockResult> {
  try {
    const res = await fetch("/api/unlock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
      credentials: "same-origin",
    });
    if (res.ok) return "ok";
    if (res.status === 401) return "wrong";
    if (res.status === 429) return "limited";
    return "unavailable";
  } catch {
    return "unavailable";
  }
}
