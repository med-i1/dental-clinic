import { Hero } from "@/components/hero";
import { AboutSection, ServicesSection, VisitSteps, WhyUsSection } from "@/components/home-sections";
import { BookingSection, FaqSection, LocationSection } from "@/components/page-sections";
import { CasesSection, DoctorsSection, TestimonialsSection } from "@/components/proof-sections";
import { JsonLd } from "@/components/json-ld";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { getGeneralFaqs } from "@/lib/faqs";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  const d = getDictionary(locale).meta;
  return pageMetadata(locale, "/", d.homeTitle, d.homeDescription);
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  const dict = getDictionary(locale);
  const faqs = getGeneralFaqs(locale).filter((f) => !f.a.startsWith("["));

  return (
    <>
      <Hero locale={locale} dict={dict} />
      <AboutSection locale={locale} dict={dict} />
      <ServicesSection locale={locale} dict={dict} />
      <WhyUsSection dict={dict} />
      <VisitSteps locale={locale} title={dict.home.visitTitle} steps={dict.home.visitSteps} />
      <DoctorsSection locale={locale} dict={dict} />
      <CasesSection locale={locale} dict={dict} />
      <TestimonialsSection locale={locale} dict={dict} />
      <BookingSection locale={locale} dict={dict} />
      <FaqSection locale={locale} dict={dict} />
      <LocationSection locale={locale} dict={dict} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
