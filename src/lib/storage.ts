import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

/**
 * Where form submissions go. Chosen with STORAGE_DRIVER:
 *   supabase - insert into Supabase over its REST API with the service-role key (server only)
 *   file     - append to .data/*.jsonl on this machine (local testing only; not for patient data in production)
 *   (unset)  - not configured: the API answers 503 and the site says plainly that nothing was saved
 */
export type Table = "appointment_requests" | "contact_messages";
export type StoreResult = { ok: true } | { ok: false; reason: "not_configured" | "failed" };

export const storageDriver = () => {
  const driver = (process.env.STORAGE_DRIVER || "").trim().toLowerCase();
  if (driver === "supabase" && process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) return "supabase";
  if (driver === "file") return "file";
  return null;
};

export async function store(table: Table, row: Record<string, unknown>): Promise<StoreResult> {
  const driver = storageDriver();
  if (!driver) return { ok: false, reason: "not_configured" };

  try {
    if (driver === "supabase") {
      const base = process.env.SUPABASE_URL!.replace(/\/$/, "");
      const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
      const res = await fetch(`${base}/rest/v1/${table}`, {
        method: "POST",
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(row),
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) {
        // Log status only: the response body could echo patient data back.
        console.error(`[storage] Supabase insert into ${table} failed with HTTP ${res.status}`);
        return { ok: false, reason: "failed" };
      }
      return { ok: true };
    }

    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, `${table}.jsonl`), `${JSON.stringify(row)}\n`, "utf8");
    return { ok: true };
  } catch (error) {
    console.error(`[storage] ${driver} write to ${table} failed:`, error instanceof Error ? error.name : "unknown");
    return { ok: false, reason: "failed" };
  }
}
