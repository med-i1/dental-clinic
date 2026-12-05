import { ar, type Dictionary } from "./ar";
import { en } from "./en";
import type { Locale } from "./config";

const dictionaries: Record<Locale, Dictionary> = { ar, en };
export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
export type { Dictionary };

/** fmt("Rated {n} out of 5", { n: 4 }) -> "Rated 4 out of 5" */
export const fmt = (template: string, vars: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? `{${key}}`));
