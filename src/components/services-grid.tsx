import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { services, type Service } from "@/content/services";
import { href, type Locale } from "@/i18n/config";
import { ServiceIcon } from "./service-icon";

/** Service tiles. The whole tile is the link; "Learn more" is its visible cue. */
export function ServicesGrid({ locale, learnMore, items = services, columns = 4 }: { locale: Locale; learnMore: string; items?: Service[]; columns?: 3 | 4 }) {
  const Chevron = locale === "ar" ? ChevronLeft : ChevronRight;
  return (
    <ul className={`grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 ${columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((s) => (
        <li key={s.slug} className="group relative flex flex-col bg-white p-6 transition-colors hover:bg-[#fbfdfd]">
          <span className="inline-flex size-12 items-center justify-center rounded-md bg-teal-wash text-teal-ink transition-colors [--icon-fill:var(--color-teal-wash)] group-hover:bg-teal-ink group-hover:text-white group-hover:[--icon-fill:var(--color-teal-ink)]">
            <ServiceIcon name={s.icon} className="size-7" />
          </span>
          <h3 className="mt-5">
            <Link href={href(locale, `/services/${s.slug}`)} className="after:absolute after:inset-0 focus-visible:outline-none group-has-[:focus-visible]:underline">
              {s.title[locale]}
            </Link>
          </h3>
          <p className="mt-2 flex-1 text-[0.95rem] text-muted">{s.summary[locale]}</p>
          <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-teal-ink" aria-hidden="true">
            {learnMore}
            <Chevron className="size-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
          </span>
        </li>
      ))}
    </ul>
  );
}
