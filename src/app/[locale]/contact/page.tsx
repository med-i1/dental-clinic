import { ClinicDetails, ClinicMap, SocialLinks } from "@/components/clinic-info";
import { ContactForm } from "@/components/contact-form";
import { ContactFallback, contactFallback, PageHeader } from "@/components/page-sections";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">) {
  const locale = (await params).locale as Locale;
  const d = getDictionary(locale).meta;
  return pageMetadata(locale, "/contact", d.contactTitle, d.contactDescription);
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const locale = (await params).locale as Locale;
  const dict = getDictionary(locale);
  const c = dict.contactPage;
  return (
    <>
      <PageHeader title={c.title} text={c.text} />
      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex flex-wrap gap-2">
              <ContactFallback dict={dict} placement="contact_page" />
            </div>
            <div className="mt-4">
              <ClinicDetails locale={locale} dict={dict} placement="contact_page" />
            </div>
            <div className="border-t border-line pt-4">
              <p className="text-sm font-semibold text-navy">{c.socialTitle}</p>
              <div className="mt-1.5">
                <SocialLinks dict={dict} />
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-line bg-white p-5 sm:p-8 lg:col-span-7">
            <h2 className="!text-xl">{c.formTitle}</h2>
            <div className="mt-6">
              <ContactForm locale={locale} dict={dict.form} contact={contactFallback(dict, "contact_fallback")} />
            </div>
          </div>
        </div>
      </section>
      <section aria-label={c.mapTitle} className="pb-20">
        <div className="container-page">
          <ClinicMap locale={locale} dict={dict} className="h-[26rem]" />
        </div>
      </section>
    </>
  );
}
