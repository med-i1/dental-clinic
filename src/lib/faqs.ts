import { clinic } from "@/config/clinic";
import { generalFaqs } from "@/content/faq";
import type { Locale } from "@/i18n/config";

/** General FAQs, with the payment answer filled from the clinic config when available. */
export function getGeneralFaqs(locale: Locale) {
  const methods = clinic.paymentMethods[locale];
  return generalFaqs[locale].map((f, i, all) => {
    if (i !== all.length - 1 || methods.length === 0) return f;
    const list = new Intl.ListFormat(locale === "ar" ? "ar" : "en", { type: "conjunction" }).format(methods);
    const rest = f.a.replace(/^\[[^\]]+\]\.?\s*/, "");
    return { ...f, a: `${list}. ${rest}` };
  });
}
