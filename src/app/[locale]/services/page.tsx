import { Info } from "lucide-react";
import { CtaBand, PageHeader } from "@/components/page-sections";
import { ServicesGrid } from "@/components/services-grid";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/services">) {
  const locale = (await params).locale as Locale;
  const d = getDictionary(locale).meta;
  return pageMetadata(locale, "/services", d.servicesTitle, d.servicesDescription);
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  const locale = (await params).locale as Locale;
  const dict = getDictionary(locale);
  return (
    <>
      <PageHeader title={dict.servicesPage.title} text={dict.servicesPage.text} />
      <section className="section">
        <div className="container-page">
          <ServicesGrid locale={locale} learnMore={dict.common.learnMore} />
          <p className="mt-8 flex max-w-3xl items-start gap-2.5 text-sm text-muted">
            <Info className="mt-0.5 size-4.5 shrink-0 text-teal-ink" aria-hidden="true" />
            {dict.servicesPage.note}
          </p>
        </div>
      </section>
      <CtaBand locale={locale} dict={dict} title={dict.home.bookingTitle} text={dict.home.bookingText} button={dict.common.bookNow} />
    </>
  );
}
