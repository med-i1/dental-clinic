import type { MetadataRoute } from "next";
import { isClinicReady } from "@/config/clinic";
import { siteUrl } from "@/config/site";

/** Blocks crawlers until the clinic's real details replace the placeholders. */
export default function robots(): MetadataRoute.Robots {
  if (!isClinicReady()) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${siteUrl}/sitemap.xml`, host: siteUrl };
}
