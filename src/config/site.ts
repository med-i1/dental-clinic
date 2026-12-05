/** Public base URL, used for canonical links, sitemap and Open Graph. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "";
