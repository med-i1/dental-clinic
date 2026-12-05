import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { has } from "@/config/clinic";
import { services } from "@/content/services";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { getGeneralFaqs } from "@/lib/faqs";
import { BookingForm } from "./booking-form";
import { ClinicDetails, ClinicMap, SocialLinks } from "./clinic-info";
import { PhoneLink, WhatsAppLink } from "./contact-links";
import { FaqList } from "./faq";

/** Server-rendered phone/WhatsApp buttons handed to client forms as a fallback. */
export function ContactFallback({ dict, placement }: { dict: Dictionary; placement: string }) {
  return (
    <>
      <PhoneLink dict={dict} placement={placement} />
      <WhatsAppLink dict={dict} placement={placement} />
    </>
  );
}
/** Only pass a fallback when there is a number to show. */
export const contactFallback = (dict: Dictionary, placement: string) =>
  has.phone() || has.whatsapp() ? <ContactFallback dict={dict} placement={placement} /> : undefined;

export function bookingFormProps(locale: Locale, dict: Dictionary) {
  return {
    locale,
    dict: dict.form,
    services: services.map((s) => ({ slug: s.slug, title: s.title[locale] })),
    privacy: { text: dict.appointmentPage.privacy, link: dict.appointmentPage.privacyLink, href: href(locale, "/privacy") },
  };
}

export function PageHeader({ title, text, children }: { title: string; text?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="border-b border-line bg-surface">
      <div className="container-page py-12 lg:py-16">
        {children}
        <h1>{title}</h1>
        {text && <p className="lede mt-4 text-[1.03em]">{text}</p>}
      </div>
    </div>
  );
}

export function BookingSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="booking" aria-labelledby="booking-title" className="section bg-surface">
      <div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="booking-title">{dict.home.bookingTitle}</h2>
          <p className="lede mt-3">{dict.home.bookingText}</p>
          <h3 className="mt-8 text-base">{dict.appointmentPage.asideTitle}</h3>
          <ul className="mt-3 space-y-2.5 text-[0.95rem] text-muted">
            {dict.appointmentPage.asideSteps.map((s) => (
              <li key={s} className="flex gap-3">
                <span className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            <ContactFallback dict={dict} placement="booking_section" />
          </div>
        </div>
        <div className="rounded-lg border border-line bg-white p-5 sm:p-8 lg:col-span-8">
          <BookingForm {...bookingFormProps(locale, dict)} contact={contactFallback(dict, "booking_fallback")} />
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="faq-title" className="section">
      <div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="faq-title">{dict.home.faqTitle}</h2>
        </div>
        <div className="lg:col-span-8">
          <FaqList items={getGeneralFaqs(locale)} />
        </div>
      </div>
    </section>
  );
}

export function LocationSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="location-title" className="section bg-surface">
      <div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="location-title">{dict.home.locationTitle}</h2>
          <div className="mt-6">
            <ClinicDetails locale={locale} dict={dict} placement="home_location" />
          </div>
          <div className="mt-4 border-t border-line pt-4">
            <p className="text-sm font-semibold text-navy">{dict.contactPage.socialTitle}</p>
            <div className="mt-1.5">
              <SocialLinks dict={dict} />
            </div>
          </div>
        </div>
        <ClinicMap locale={locale} dict={dict} className="min-h-80 lg:col-span-7 lg:min-h-full" />
      </div>
    </section>
  );
}

export function CtaBand({ locale, dict, title, text, button, service }: { locale: Locale; dict: Dictionary; title: string; text: string; button: string; service?: string }) {
  return (
    <section className="bg-navy">
      <div className="container-page flex flex-col gap-6 py-14 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="!text-white">{title}</h2>
          <p className="mt-2 text-white/75">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={href(locale, `/appointment${service ? `?service=${service}` : ""}`)} className="btn btn-on-dark" data-track="booking_start" data-placement="cta_band">
            <CalendarCheck className="size-4.5" aria-hidden="true" />
            {button}
          </Link>
          <WhatsAppLink dict={dict} placement="cta_band" variant="on-dark" />
        </div>
      </div>
    </section>
  );
}
