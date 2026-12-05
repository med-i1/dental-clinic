/** Kept separate from the service content so browser code can validate without loading every page's text. */
export const serviceSlugs = [
  "dental-implants",
  "cosmetic-dentistry",
  "teeth-whitening",
  "orthodontics",
  "root-canal-treatment",
  "dental-cleaning",
  "pediatric-dentistry",
  "crowns-and-veneers",
] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];
