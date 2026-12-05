import type { Localized } from "@/i18n/config";

/**
 * Clinic facts. Everything here is shown to patients and used in structured data,
 * so only enter real, verified information.
 *
 * Empty strings / nulls are treated as "not provided yet": the site shows a clearly
 * marked placeholder instead of inventing a value, hides the matching buttons, and
 * keeps search engines out (see `isClinicReady`).
 */
export interface OpeningHours {
  label: Localized;
  /** schema.org day names, e.g. ["Saturday", "Sunday"] */
  days: string[];
  /** 24h "HH:MM", e.g. "12:00" */
  opens: string;
  closes: string;
}

export interface ClinicConfig {
  name: Localized;
  tagline: Localized;
  /** International format, digits only after "+", e.g. "+201001234567" */
  phone: string;
  whatsapp: string;
  email: string;
  address: Localized;
  addressDetails: { street: string; locality: string; region: string; postalCode: string; country: string };
  /** Text Google Maps can find (clinic name + street + city). Used for the embed and directions link. */
  mapQuery: string;
  geo: { lat: number; lng: number } | null;
  hours: OpeningHours[];
  /** 0 = Sunday ... 6 = Saturday. Dates on these days are refused by the booking form. */
  closedWeekdays: number[];
  social: { label: string; url: string }[];
  googleReviewsUrl: string;
  paymentMethods: Localized<string[]>;
  /** Shown in the hero only when both are real numbers. */
  stats: { yearsOfExperience: number | null; patientsTreated: number | null };
  foundedYear: number | null;
  credentials: Localized<string[]>;
}

export const clinic: ClinicConfig = {
  name: { ar: "[اسم العيادة]", en: "[Clinic name]" },
  tagline: { ar: "عيادة أسنان", en: "Dental clinic" },
  phone: "",
  whatsapp: "",
  email: "",
  address: { ar: "", en: "" },
  addressDetails: { street: "", locality: "", region: "", postalCode: "", country: "EG" },
  mapQuery: "",
  geo: null,
  hours: [],
  closedWeekdays: [],
  social: [],
  googleReviewsUrl: "",
  paymentMethods: { ar: [], en: [] },
  stats: { yearsOfExperience: null, patientsTreated: null },
  foundedYear: null,
  credentials: { ar: [], en: [] },
};

const isPlaceholder = (value: string) => value.trim() === "" || /^\[.*\]$/.test(value.trim());

export const has = {
  name: () => !isPlaceholder(clinic.name.ar) && !isPlaceholder(clinic.name.en),
  phone: () => clinic.phone.trim() !== "",
  whatsapp: () => clinic.whatsapp.trim() !== "",
  email: () => clinic.email.trim() !== "",
  address: () => clinic.address.ar.trim() !== "" && clinic.address.en.trim() !== "",
  map: () => clinic.mapQuery.trim() !== "",
  hours: () => clinic.hours.length > 0,
  social: () => clinic.social.length > 0,
  stats: () => clinic.stats.yearsOfExperience !== null && clinic.stats.patientsTreated !== null,
};

/** The site is ready for patients (and search engines) once the essentials are real. */
export const isClinicReady = () => has.name() && has.phone() && has.address();

const digits = (value: string) => value.replace(/[^\d]/g, "");
export const telHref = () => `tel:+${digits(clinic.phone)}`;
export const whatsappHref = (message?: string) =>
  `https://wa.me/${digits(clinic.whatsapp)}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
export const mapEmbedSrc = () => `https://www.google.com/maps?q=${encodeURIComponent(clinic.mapQuery)}&output=embed`;
export const directionsHref = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.mapQuery)}`;

/** Booking time windows (the form asks for a preferred window, not an exact slot). */
export const timeWindows = [
  { id: "morning", label: { ar: "الصبح", en: "Morning" } },
  { id: "afternoon", label: { ar: "بعد الضهر", en: "Afternoon" } },
  { id: "evening", label: { ar: "بالليل", en: "Evening" } },
  { id: "any", label: { ar: "أي وقت يناسب العيادة", en: "Any time that suits the clinic" } },
] as const;
export type TimeWindowId = (typeof timeWindows)[number]["id"];
