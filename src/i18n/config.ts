export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";

export type Localized<T = string> = Record<Locale, T>;

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);
export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");
export const otherLocale = (locale: Locale): Locale => (locale === "ar" ? "en" : "ar");

/** Prefix an internal path with the locale: href("ar", "/services") -> "/ar/services" */
export const href = (locale: Locale, path = "/") => `/${locale}${path === "/" ? "" : path}`;
