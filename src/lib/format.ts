import type { Locale } from "@/i18n/config";
export const numberLocale = (locale: Locale) => (locale === "ar" ? "ar-EG" : "en-GB");
export const formatNumber = (n: number, locale: Locale) => new Intl.NumberFormat(numberLocale(locale)).format(n);
