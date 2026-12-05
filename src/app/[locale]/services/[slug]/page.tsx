import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronLeft, ChevronRight, Info } from "lucide-react";
import { FaqList } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { CtaBand, PageHeader } from "@/components/page-sections";
import { ServiceIcon } from "@/components/service-icon";
import { ServicesGrid } from "@/components/services-grid";
import { siteUrl } from "@/config/site";
import { getService, services } from "@/content/services";
import { fmt, getDictionary } from "@/i18n";
import { href, locales, type Locale } from "@/i18n/config";
import { formatNumber } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => locales.flatMap((locale) => services.map((s) => ({ locale, slug: s.slug })));

export async function generateMetadata({ params }: PageProps<"/[locale]/services/[slug]">) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata(locale, `/services/${slug}`, service.title[locale], service.summary[locale]);
}

export default async function ServicePage({ params }: PageProps<"/[locale]/services/[slug]">) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const service = getService(slug);
  if (!service) notFound();
  const dict = getDictionary(locale);
  const p = dict.servicePage;
  const title = service.title[locale];
  const inSentence = locale === "en" ? title.toLowerCase() : title;
  const Back = locale === "ar" ? ChevronRight : ChevronLeft;
  const others = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHeader title={title} text={service.summary[locale]}>
        <Link href={href(locale, "/services")} className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-teal-ink hover:text-navy">
          <Back className="size-4" aria-hidden="true" />
          {p.back}
        </Link>
        <span className="mb-5 flex size-14 items-center justify-center rounded-md bg-white text-teal-ink">
          <ServiceIcon name={service.icon} className="size-8" />
        </span>
      </PageHeader>

      <article className="section">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            <div className="space-y-4 text-[1.04em]">
              {service.intro[locale].map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <section aria-labelledby="benefits">
              <h2 id="benefits" className="!text-xl">{p.benefits}</h2>
              <ul className="mt-4 space-y-3">
                {service.benefits[locale].map((b) => (
                  <li key={b} className="flex gap-3">
                    <Check className="mt-1 size-5 shrink-0 text-teal-ink" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="considerations">
              <h2 id="considerations" className="!text-xl">{p.considerations}</h2>
              <ul className="mt-4 space-y-3">
                {service.considerations[locale].map((c) => (
                  <li key={c} className="flex gap-3">
                    <Info className="mt-1 size-5 shrink-0 text-[#94763f]" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="process">
              <h2 id="process" className="!text-xl">{p.process}</h2>
              <ol className="mt-5 border-s border-line">
                {service.steps[locale].map((s, i) => (
                  <li key={s.title} className="relative pb-7 ps-8 last:pb-0">
                    <span className="absolute -start-[0.8rem] top-0 flex size-6 items-center justify-center rounded-full border border-line bg-canvas text-xs font-semibold text-[#94763f] tabular-nums">
                      {formatNumber(i + 1, locale)}
                    </span>
                    <h3 className="text-base">{s.title}</h3>
                    <p className="mt-1 text-[0.95rem] text-muted">{s.text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="faq">
              <h2 id="faq" className="!text-xl">{p.faq}</h2>
              <div className="mt-4">
                <FaqList items={service.faqs[locale]} />
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="space-y-6 lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <div className="rounded-lg border border-line bg-white p-6">
                <h2 className="!text-base">{p.suitableFor}</h2>
                <p className="mt-2 text-[0.95rem]">{service.suitableFor[locale]}</p>
                <Link href={href(locale, `/appointment?service=${slug}`)} className="btn btn-primary mt-6 w-full whitespace-normal text-center" data-track="booking_start" data-placement="service_aside">
                  {fmt(p.ctaButton, { service: inSentence })}
                </Link>
              </div>
              <p className="text-sm text-muted">{p.disclaimer}</p>
            </div>
          </aside>
        </div>
      </article>

      <CtaBand locale={locale} dict={dict} title={fmt(p.ctaTitle, { service: inSentence })} text={p.ctaText} button={dict.common.bookNow} service={slug} />

      <section aria-labelledby="other-services" className="section">
        <div className="container-page">
          <h2 id="other-services">{p.other}</h2>
          <div className="mt-8">
            <ServicesGrid locale={locale} learnMore={dict.common.learnMore} items={others} columns={3} />
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: title,
          description: service.summary[locale],
          url: `${siteUrl}/${locale}/services/${slug}`,
          inLanguage: locale,
          about: { "@type": "MedicalProcedure", name: title },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faqs[locale].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
