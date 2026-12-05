/**
 * Validation shared by the browser (instant feedback) and the API routes (the real check).
 * Errors are codes; the UI turns them into localized messages.
 */
import { clinic, timeWindows } from "@/config/clinic";
import { serviceSlugs } from "@/content/service-slugs";

export type ErrorCode =
  | "required" | "nameShort" | "nameLong" | "phone" | "service" | "datePast" | "dateFar"
  | "dateClosed" | "dateInvalid" | "time" | "tooLong" | "email" | "messageShort";

export type FieldErrors<K extends string> = Partial<Record<K, ErrorCode>>;

export const LIMITS = { name: 80, notes: 600, subject: 120, message: 2000, email: 160 } as const;
export const CONSULTATION = "consultation";
export const serviceIds: string[] = [CONSULTATION, ...serviceSlugs];

/** Arabic-Indic and Persian digits -> ASCII, so "٠١٠١٢٣٤٥٦٧٨" is accepted. */
export const toAsciiDigits = (value: string) =>
  value.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));

/** Trim, drop control characters and angle brackets, collapse runs of spaces (keeps newlines for notes). */
export const cleanText = (value: unknown, multiline = false) => {
  if (typeof value !== "string") return "";
  let v = value.normalize("NFC").replace(/[<>]/g, "");
  v = multiline
    ? v.replace(/[^\S\n]+/g, " ").replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "").replace(/\n{3,}/g, "\n\n")
    : v.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ");
  return v.trim();
};

/**
 * Normalizes a phone number to "+<country><number>".
 * Egyptian mobiles in local format (01xxxxxxxxx) become +201xxxxxxxxx.
 * Other countries must be written with their country code (+ or 00).
 */
export const normalizePhone = (raw: string): string | null => {
  const v = toAsciiDigits(raw).replace(/[\s\-().]/g, "");
  if (/^01[0125]\d{8}$/.test(v)) return `+2${v}`;
  if (/^(\+|00)201[0125]\d{8}$/.test(v)) return `+${v.replace(/^(\+|00)/, "")}`;
  if (/^(\+|00)[1-9]\d{7,14}$/.test(v) && !/^(\+|00)20/.test(v)) return `+${v.replace(/^(\+|00)/, "")}`;
  return null;
};

/** Today's date in Cairo as YYYY-MM-DD (the clinic's calendar, not the visitor's). */
export const clinicToday = (now = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);

const addDays = (iso: string, days: number) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};
export const maxBookingDate = (now = new Date()) => addDays(clinicToday(now), 90);
export const weekdayOf = (iso: string) => new Date(`${iso}T00:00:00Z`).getUTCDay();

export const checkDate = (value: string, now = new Date()): ErrorCode | null => {
  if (!value) return "required";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(`${value}T00:00:00Z`))) return "dateInvalid";
  if (new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) !== value) return "dateInvalid";
  if (value < clinicToday(now)) return "datePast";
  if (value > maxBookingDate(now)) return "dateFar";
  if (clinic.closedWeekdays.includes(weekdayOf(value))) return "dateClosed";
  return null;
};

export interface AppointmentInput {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}

export function validateAppointment(input: object, now = new Date()) {
  const raw = input as Record<string, unknown>;
  const data: AppointmentInput = {
    name: cleanText(raw.name),
    phone: cleanText(raw.phone),
    service: cleanText(raw.service),
    date: cleanText(raw.date),
    time: cleanText(raw.time),
    notes: cleanText(raw.notes, true),
  };
  const errors: FieldErrors<keyof AppointmentInput> = {};

  if (!data.name) errors.name = "required";
  else if ([...data.name].length < 2) errors.name = "nameShort";
  else if ([...data.name].length > LIMITS.name) errors.name = "nameLong";

  const phone = data.phone ? normalizePhone(data.phone) : null;
  if (!data.phone) errors.phone = "required";
  else if (!phone) errors.phone = "phone";

  if (!data.service) errors.service = "required";
  else if (!serviceIds.includes(data.service)) errors.service = "service";

  const dateError = checkDate(data.date, now);
  if (dateError) errors.date = dateError;

  if (!data.time) errors.time = "required";
  else if (!timeWindows.some((w) => w.id === data.time)) errors.time = "time";

  if ([...data.notes].length > LIMITS.notes) errors.notes = "tooLong";

  const ok = Object.keys(errors).length === 0;
  return { ok, errors, data: ok ? { ...data, phone: phone as string } : data };
}

export interface ContactInput {
  name: string;
  phone: string;
  email: string;
  message: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(input: object) {
  const raw = input as Record<string, unknown>;
  const data: ContactInput = {
    name: cleanText(raw.name),
    phone: cleanText(raw.phone),
    email: cleanText(raw.email).toLowerCase(),
    message: cleanText(raw.message, true),
  };
  const errors: FieldErrors<keyof ContactInput> = {};

  if (!data.name) errors.name = "required";
  else if ([...data.name].length < 2) errors.name = "nameShort";
  else if ([...data.name].length > LIMITS.name) errors.name = "nameLong";

  const phone = data.phone ? normalizePhone(data.phone) : null;
  if (!data.phone) errors.phone = "required";
  else if (!phone) errors.phone = "phone";

  if (data.email && (!EMAIL.test(data.email) || data.email.length > LIMITS.email)) errors.email = "email";

  if (!data.message) errors.message = "required";
  else if ([...data.message].length < 10) errors.message = "messageShort";
  else if ([...data.message].length > LIMITS.message) errors.message = "tooLong";

  const ok = Object.keys(errors).length === 0;
  return { ok, errors, data: ok ? { ...data, phone: phone as string } : data };
}
