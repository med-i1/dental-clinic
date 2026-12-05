import { clinic, has, isClinicReady } from "@/config/clinic";
import { siteUrl } from "@/config/site";
import { services } from "@/content/services";
import type { Locale } from "@/i18n/config";

/**
 * Dentist (a MedicalClinic subtype) structured data, built only from real config values.
 * Nothing is emitted until the clinic's name, phone and address are set.
 */
export function ClinicJsonLd({ locale }: { locale: Locale }) {
  if (!isClinicReady()) return null;
  const a = clinic.addressDetails;
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["Dentist", "MedicalClinic"],
    "@id": `${siteUrl}/#clinic`,
    name: clinic.name[locale],
    url: `${siteUrl}/${locale}`,
    telephone: clinic.phone,
    image: `${siteUrl}/${locale}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street || clinic.address[locale],
      addressLocality: a.locality || undefined,
      addressRegion: a.region || undefined,
      postalCode: a.postalCode || undefined,
      addressCountry: a.country,
    },
    availableService: services.map((s) => ({ "@type": "MedicalProcedure", name: s.title[locale] })),
  };
  if (clinic.email) data.email = clinic.email;
  if (clinic.geo) data.geo = { "@type": "GeoCoordinates", latitude: clinic.geo.lat, longitude: clinic.geo.lng };
  if (has.hours())
    data.openingHoursSpecification = clinic.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.map((d) => `https://schema.org/${d}`),
      opens: h.opens,
      closes: h.closes,
    }));
  if (has.social()) data.sameAs = clinic.social.map((s) => s.url);
  if (clinic.paymentMethods.en.length) data.paymentAccepted = clinic.paymentMethods.en.join(", ");
  if (clinic.foundedYear) data.foundingDate = String(clinic.foundedYear);

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }} />;
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }} />;
}
