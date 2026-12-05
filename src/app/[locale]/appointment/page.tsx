import { Suspense } from "react";
import { AlertCircle } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { bookingFormProps, ContactFallback, contactFallback, PageHeader } from "@/components/page-sections";
import { FaqList } from "@/components/faq";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { getGeneralFaqs } from "@/lib/faqs";
import { formatNumber } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { BookingFromQuery } from "./booking-from-query";

export async function generateMetadata({ params }: PageProps<"/[locale]/appointment">) {
  const locale = (await params).locale as Locale;
  const d = getDictionary(locale).meta;
  return pageMetadata(locale, "/appointment", d.appointmentTitle, d.appointmentDescription);
}

export default async function AppointmentPage({ params }: PageProps<"/[locale]/appointment">) {
  const locale = (await params).locale as Locale;
  const dict = getDictionary(locale);
  const a = dict.appointmentPage;
  const formProps = { ...bookingFormProps(locale, dict), contact: contactFallback(dict, "appointment_fallback") };

  return (
    <>
      <span data-booking-page hidden />
      <PageHeader title={a.title} text={a.text} />
      <section className="section !pt-12">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="rounded-lg border border-line bg-white p-5 sm:p-8 lg:col-span-7">
            <Suspense fallback={<BookingForm {...formProps} />}>
              <BookingFromQuery {...formProps} />
            </Suspense>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <h2 className="!text-lg">{a.asideTitle}</h2>
            <ol className="mt-4 space-y-4">
              {a.asideSteps.map((s, i) => (
                <li key={s} className="flex gap-3">
                  {i === a.asideSteps.length - 1 ? (
                    <AlertCircle className="mt-1 size-5 shrink-0 text-danger" aria-hidden="true" />
                  ) : (
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-line text-xs font-semibold text-[#94763f]">
                      {formatNumber(i + 1, locale)}
                    </span>
                  )}
                  <span className="text-[0.95rem]">{s}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-2">
              <ContactFallback dict={dict} placement="appointment_aside" />
            </div>
            <div className="mt-12">
              <h2 className="!text-lg">{dict.home.faqTitle}</h2>
              <div className="mt-3">
                <FaqList items={getGeneralFaqs(locale).slice(0, 3)} />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
