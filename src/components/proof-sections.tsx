import { Quote, ShieldCheck, Star } from "lucide-react";
import { clinic } from "@/config/clinic";
import { cases, testimonials } from "@/content/social-proof";
import { dirOf, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { BeforeAfter } from "./before-after";
import { DoctorsGrid } from "./doctors";
import { SectionHeading } from "./section-heading";

export function DoctorsSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="doctors-title" className="section">
      <div className="container-page">
        <SectionHeading id="doctors-title" title={dict.home.doctorsTitle} text={dict.home.doctorsText} />
        <div className="mt-10">
          <DoctorsGrid locale={locale} />
        </div>
      </div>
    </section>
  );
}

export function CasesSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.home;
  const labels = { before: h.casesBefore, after: h.casesAfter, slider: h.casesSliderLabel };
  return (
    <section aria-labelledby="cases-title" className="section bg-surface">
      <div className="container-page">
        <SectionHeading id="cases-title" title={h.casesTitle} text={h.casesText} />
        {cases.length > 0 ? (
          <ul className="mt-10 grid gap-10 md:grid-cols-2">
            {cases.map((c) => (
              <li key={c.before}>
                <BeforeAfter dir={dirOf(locale)} before={{ src: c.before, placeholder: "" }} after={{ src: c.after, placeholder: "" }} alt={c.alt[locale]} labels={labels} />
                <h3 className="mt-4">{c.treatment[locale]}</h3>
                <p className="mt-1 text-[0.95rem] text-muted">{c.note[locale]}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <BeforeAfter dir={dirOf(locale)} before={{ placeholder: h.casesPlaceholderBefore }} after={{ placeholder: h.casesPlaceholderAfter }} labels={labels} />
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <ShieldCheck className="size-8 text-teal-ink" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-3">{h.casesEmptyTitle}</h3>
              <p className="mt-2 text-muted">{h.casesEmptyText}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function TestimonialsSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.home;
  return (
    <section aria-labelledby="testimonials-title" className="section">
      <div className="container-page">
        <SectionHeading id="testimonials-title" title={h.testimonialsTitle} />
        {testimonials.length > 0 ? (
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <li key={i} className="flex flex-col rounded-lg border border-line bg-white p-6">
                {t.rating && (
                  <p className="flex gap-0.5 text-gold" aria-label={h.testimonialsRating.replace("{n}", String(t.rating))}>
                    {Array.from({ length: 5 }, (_, n) => (
                      <Star key={n} className="size-4" fill={n < t.rating! ? "currentColor" : "none"} aria-hidden="true" />
                    ))}
                  </p>
                )}
                <blockquote className="mt-4 flex-1">
                  <p>{t.quote[locale]}</p>
                </blockquote>
                <p className="mt-5 text-sm font-semibold text-navy">
                  {t.author[locale]}
                  {t.source && <span className="font-normal text-muted"> ({t.source})</span>}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 flex max-w-2xl gap-4 rounded-lg border border-dashed border-line p-6">
            <Quote className="size-7 shrink-0 text-[#b7c4cd] rtl:-scale-x-100" aria-hidden="true" />
            <div>
              <p className="text-muted">{h.testimonialsEmpty}</p>
              {clinic.googleReviewsUrl && (
                <a href={clinic.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="text-link mt-3 inline-block">
                  {h.testimonialsGoogle}
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
