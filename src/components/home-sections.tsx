import Link from "next/link";
import { Armchair, ClipboardList, MessagesSquare, ScanLine, Stethoscope } from "lucide-react";
import { photos } from "@/content/media";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { formatNumber } from "@/lib/format";
import { MaybePlaceholder } from "./placeholder";
import { Photo } from "./photo";
import { SectionHeading } from "./section-heading";
import { ServicesGrid } from "./services-grid";

export function AboutSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.home;
  return (
    <section aria-labelledby="about-title" className="section">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-center">
        <Photo photo={photos.reception} locale={locale} stockLabel={dict.common.stockPhoto} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3] rounded-lg lg:col-span-5 lg:aspect-[4/5]" />
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 id="about-title">{h.aboutTitle}</h2>
          <div className="mt-5 space-y-4 text-[1.02em]">
            {h.aboutText.map((p, i) => (
              <p key={i}>{i === 0 ? <AboutLead text={p} /> : p}</p>
            ))}
          </div>
          <dl className="mt-8 grid gap-6 sm:grid-cols-3 sm:gap-5">
            {h.aboutPoints.map((pt) => (
              <div key={pt.title} className="border-t-2 border-teal pt-4">
                <dt className="font-semibold text-navy">{pt.title}</dt>
                <dd className="mt-1.5 text-[0.93rem] text-muted">{pt.text}</dd>
              </div>
            ))}
          </dl>
          <Link href={href(locale, "/about")} className="text-link mt-8 inline-block">
            {h.aboutLink}
          </Link>
        </div>
      </div>
    </section>
  );
}

/** The clinic name inside the intro may still be a "[...]" placeholder. */
function AboutLead({ text }: { text: string }) {
  const m = text.match(/^(\[[^\]]+\])([\s\S]*)$/);
  if (!m) return <>{text}</>;
  return (
    <>
      <MaybePlaceholder text={m[1]} />
      {m[2]}
    </>
  );
}

export function ServicesSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="services-title" className="section bg-surface">
      <div className="container-page">
        <SectionHeading id="services-title" title={dict.home.servicesTitle} text={dict.home.servicesText}>
          <Link href={href(locale, "/services")} className="text-link shrink-0">
            {dict.home.servicesAll}
          </Link>
        </SectionHeading>
        <div className="mt-10">
          <ServicesGrid locale={locale} learnMore={dict.common.learnMore} />
        </div>
      </div>
    </section>
  );
}

const whyIcons = [Stethoscope, ScanLine, ClipboardList, Armchair, MessagesSquare];

export function WhyUsSection({ dict }: { dict: Dictionary }) {
  return (
    <section aria-labelledby="why-title" className="section bg-navy text-white/80">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="why-title" className="!text-white">
            {dict.home.whyTitle}
          </h2>
          <span className="mt-6 block h-px w-14 bg-gold" aria-hidden="true" />
        </div>
        <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-8">
          {dict.home.whyItems.map((item, i) => {
            const Icon = whyIcons[i % whyIcons.length];
            return (
              <li key={item.title} className="flex gap-4">
                <Icon className="mt-1 size-6 shrink-0 text-teal" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3 className="!text-white">{item.title}</h3>
                  <p className="mt-1.5 text-[0.95rem]">{item.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** A real sequence, so it is numbered. */
export function VisitSteps({ locale, title, steps }: { locale: Locale; title: string; steps: { title: string; text: string }[] }) {
  return (
    <section aria-labelledby="visit-title" className="section">
      <div className="container-page">
        <h2 id="visit-title">{title}</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="relative border-t border-line pt-6">
              <span className="absolute -top-px start-0 h-0.5 w-10 bg-gold" aria-hidden="true" />
              <span className="text-base font-semibold text-[#94763f] tabular-nums">{formatNumber(i + 1, locale)}</span>
              <h3 className="mt-2">{s.title}</h3>
              <p className="mt-1.5 text-[0.95rem] text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
