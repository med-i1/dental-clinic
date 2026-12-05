import type { Metadata } from "next";
import { clinic, has, isClinicReady } from "@/config/clinic";
import { siteUrl } from "@/config/site";
import { locales, type Locale } from "@/i18n/config";

/** Per-page metadata with canonical + hreflang alternates and Open Graph. */
export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = (l: Locale) => `${siteUrl}/${l}${path === "/" ? "" : path}`;
  const fullTitle = has.name() ? `${title} | ${clinic.name[locale]}` : title;
  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url(locale),
      languages: { ...Object.fromEntries(locales.map((l) => [l, url(l)])), "x-default": url("ar") },
    },
    openGraph: {
      type: "website",
      url: url(locale),
      title: fullTitle,
      description,
      siteName: has.name() ? clinic.name[locale] : undefined,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_EG",
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
    // Keep search engines out until real clinic details replace the placeholders.
    robots: isClinicReady() ? { index: true, follow: true } : { index: false, follow: false },
  };
}
