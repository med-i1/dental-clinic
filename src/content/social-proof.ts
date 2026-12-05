import type { Localized } from "@/i18n/config";

/**
 * Real patient feedback only. Never write or paraphrase reviews that weren't given.
 * Keep the patient's written permission on file before publishing their name or words.
 */
export interface Testimonial {
  quote: Localized;
  /** First name + initial, or "Patient" if they prefer to stay anonymous */
  author: Localized;
  /** 1–5, only if the patient gave a rating (e.g. on Google) */
  rating?: number;
  /** Where the review came from, e.g. "Google" */
  source?: string;
}
export const testimonials: Testimonial[] = [];

/**
 * Before/after cases. Publish only with the patient's signed consent for this use.
 * Put images in /public/cases/ (same size and framing for both photos of a case).
 */
export interface BeforeAfterCase {
  treatment: Localized;
  note: Localized;
  before: string;
  after: string;
  alt: Localized;
}
export const cases: BeforeAfterCase[] = [];
