import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { services } from "@/content/services";
import { locales } from "@/i18n/config";

const paths = ["/", "/services", ...services.map((s) => `/services/${s.slug}`), "/about", "/contact", "/appointment", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (locale: string, path: string) => `${siteUrl}/${locale}${path === "/" ? "" : path}`;
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: url(locale, path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : path === "/appointment" ? 0.9 : path.startsWith("/services") ? 0.8 : 0.5,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, url(l, path)])) },
    })),
  );
}
