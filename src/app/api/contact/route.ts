import { clientIp, json, looksAutomated, rateLimited, readJson, sameOrigin } from "@/lib/guard";
import { store } from "@/lib/storage";
import { validateContact } from "@/lib/validation";
import { isLocale } from "@/i18n/config";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json(403, { ok: false, code: "rejected" });
  if (rateLimited(`contact:${clientIp(request)}`)) return json(429, { ok: false, code: "rate_limited" });

  const body = await readJson(request);
  if (!body) return json(400, { ok: false, code: "rejected" });
  if (looksAutomated(body)) return json(400, { ok: false, code: "rejected" });

  const result = validateContact(body);
  if (!result.ok) return json(422, { ok: false, code: "validation", errors: result.errors });

  const id = crypto.randomUUID();
  const { name, phone, email, message } = result.data;
  const saved = await store("contact_messages", {
    id,
    full_name: name,
    phone,
    email: email || null,
    message,
    locale: typeof body.locale === "string" && isLocale(body.locale) ? body.locale : "ar",
    created_at: new Date().toISOString(),
  });

  if (!saved.ok) {
    return saved.reason === "not_configured"
      ? json(503, { ok: false, code: "not_configured" })
      : json(500, { ok: false, code: "server" });
  }
  return json(201, { ok: true, reference: id.slice(0, 8).toUpperCase() });
}
