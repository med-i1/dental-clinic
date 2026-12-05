import { clientIp, json, looksAutomated, rateLimited, readJson, sameOrigin } from "@/lib/guard";
import { store } from "@/lib/storage";
import { validateAppointment } from "@/lib/validation";
import { isLocale } from "@/i18n/config";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json(403, { ok: false, code: "rejected" });
  if (rateLimited(`appointment:${clientIp(request)}`)) return json(429, { ok: false, code: "rate_limited" });

  const body = await readJson(request);
  if (!body) return json(400, { ok: false, code: "rejected" });
  if (looksAutomated(body)) return json(400, { ok: false, code: "rejected" });

  const result = validateAppointment(body);
  if (!result.ok) return json(422, { ok: false, code: "validation", errors: result.errors });

  const reference = crypto.randomUUID();
  const { name, phone, service, date, time, notes } = result.data;
  const saved = await store("appointment_requests", {
    id: reference,
    full_name: name,
    phone,
    service,
    preferred_date: date,
    preferred_time: time,
    notes: notes || null,
    locale: typeof body.locale === "string" && isLocale(body.locale) ? body.locale : "ar",
    created_at: new Date().toISOString(),
  });

  if (!saved.ok) {
    return saved.reason === "not_configured"
      ? json(503, { ok: false, code: "not_configured" })
      : json(500, { ok: false, code: "server" });
  }
  return json(201, { ok: true, reference: reference.slice(0, 8).toUpperCase() });
}
