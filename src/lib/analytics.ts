/**
 * Conversion events. Pushed to window.dataLayer (Google Tag Manager) and gtag if present,
 * so they work with GTM, GA4 or any tool that reads the dataLayer.
 *
 * Events: appointment_submit, contact_submit, whatsapp_click, phone_click, booking_start
 */
export type ConversionEvent = "appointment_submit" | "contact_submit" | "whatsapp_click" | "phone_click" | "booking_start";

type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void;
declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: Gtag;
  }
}

export function track(event: ConversionEvent, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });
  window.gtag?.("event", event, params);
  if (process.env.NODE_ENV !== "production") console.info("[track]", event, params);
}
