import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { clinic, has } from "@/config/clinic";
import { photos } from "@/content/media";
import { services } from "@/content/services";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { formatNumber } from "@/lib/format";
import { WhatsAppLink } from "./contact-links";
import { Photo } from "./photo";
import { QuickBook } from "./quick-book";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.home;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="container-page grid items-center gap-10 pb-16 pt-10 lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-16">
        <div className="lg:col-span-5">
          <h1 id="hero-title">{h.heroTitle}</h1>
          <p className="lede mt-5 text-[1.05em]">{h.heroText}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href={href(locale, "/appointment")} className="btn btn-primary" data-track="booking_start" data-placement="hero">
              <CalendarCheck className="size-4.5" aria-hidden="true" />
              {dict.common.bookNow}
            </Link>
            <Link href={href(locale, "/services")} className="btn btn-secondary">
              {dict.common.exploreServices}
            </Link>
          </div>
          <div className="mt-4">
            <WhatsAppLink dict={dict} placement="hero" variant="plain" />
          </div>

          {has.stats() && (
            <dl className="mt-10 flex gap-10 border-t border-line pt-6">
              <div>
                <dt className="text-sm text-muted">{h.statsYears}</dt>
                <dd className="text-2xl font-semibold text-navy tabular-nums">{formatNumber(clinic.stats.yearsOfExperience!, locale)}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">{h.statsPatients}</dt>
                <dd className="text-2xl font-semibold text-navy tabular-nums">{formatNumber(clinic.stats.patientsTreated!, locale)}+</dd>
              </div>
            </dl>
          )}
        </div>

        <div className="relative lg:col-span-7">
          <Photo
            photo={photos.hero}
            locale={locale}
            stockLabel={dict.common.stockPhoto}
            sizes="(min-width: 1024px) 58vw, 100vw"
            priority
            captionAt="top"
            className="hero-photo aspect-[4/3] rounded-lg lg:aspect-[5/4] lg:max-h-[620px] lg:w-full"
          />
          <div className="hero-card relative z-10 -mt-14 mx-3 rounded-lg bg-navy p-5 shadow-[0_24px_48px_-24px_rgba(12,35,53,0.55)] sm:mx-8 sm:p-6 lg:absolute lg:-bottom-10 lg:-start-8 lg:mx-0 lg:mt-0 lg:w-[22.5rem]">
            <span className="absolute inset-x-6 top-0 h-px bg-gold" aria-hidden="true" />
            <QuickBook
              locale={locale}
              action={href(locale, "/appointment")}
              services={services.map((s) => ({ slug: s.slug, title: s.title[locale] }))}
              closedWeekdays={clinic.closedWeekdays}
              labels={{
                title: h.quickTitle,
                text: h.quickText,
                service: h.quickService,
                serviceAny: h.quickServiceAny,
                day: h.quickDay,
                cont: h.quickContinue,
                today: h.quickToday,
                tomorrow: h.quickTomorrow,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
