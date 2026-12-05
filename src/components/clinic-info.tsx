import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { clinic, directionsHref, has, mapEmbedSrc, telHref, whatsappHref } from "@/config/clinic";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { Placeholder } from "./placeholder";
import { WhatsAppIcon } from "./service-icon";

function Row({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 py-4">
      <span className="mt-1 text-teal-ink">{icon}</span>
      <div className="min-w-0">
        <dt className="text-sm font-semibold text-navy">{title}</dt>
        <dd className="mt-0.5">{children}</dd>
      </div>
    </div>
  );
}

export function OpeningHours({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  if (!has.hours()) return <Placeholder>{dict.contactPage.hoursPlaceholder}</Placeholder>;
  return (
    <ul className="space-y-1">
      {clinic.hours.map((h) => (
        <li key={h.label.en} className="flex flex-wrap justify-between gap-x-6">
          <span>{h.label[locale]}</span>
          <bdi dir="ltr" className="tabular-nums text-muted">
            {h.opens} – {h.closes}
          </bdi>
        </li>
      ))}
    </ul>
  );
}

/** Address, phone, WhatsApp, email and hours as a definition list. */
export function ClinicDetails({ locale, dict, placement }: { locale: Locale; dict: Dictionary; placement: string }) {
  const p = dict.contactPage;
  return (
    <dl className="divide-y divide-line">
      <Row icon={<MapPin className="size-5" aria-hidden="true" />} title={p.addressTitle}>
        {has.address() ? (
          <>
            <address className="not-italic">{clinic.address[locale]}</address>
            {has.map() && (
              <a href={directionsHref()} target="_blank" rel="noopener noreferrer" className="text-link mt-1 inline-block text-sm">
                {dict.common.directions}
              </a>
            )}
          </>
        ) : (
          <Placeholder>{p.addressPlaceholder}</Placeholder>
        )}
      </Row>
      <Row icon={<Phone className="size-5" aria-hidden="true" />} title={p.phoneTitle}>
        {has.phone() ? (
          <a href={telHref()} className="text-link" data-track="phone_click" data-placement={placement}>
            <bdi dir="ltr">{clinic.phone}</bdi>
          </a>
        ) : (
          <Placeholder>{p.phonePlaceholder}</Placeholder>
        )}
      </Row>
      <Row icon={<WhatsAppIcon className="size-5" />} title={dict.common.whatsapp}>
        {has.whatsapp() ? (
          <a href={whatsappHref(dict.common.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="text-link" data-track="whatsapp_click" data-placement={placement}>
            <bdi dir="ltr">{clinic.whatsapp}</bdi>
          </a>
        ) : (
          <Placeholder>{p.whatsappPlaceholder}</Placeholder>
        )}
      </Row>
      {has.email() && (
        <Row icon={<Mail className="size-5" aria-hidden="true" />} title={p.emailTitle}>
          <a href={`mailto:${clinic.email}`} className="text-link">
            {clinic.email}
          </a>
        </Row>
      )}
      <Row icon={<Clock className="size-5" aria-hidden="true" />} title={p.hoursTitle}>
        <OpeningHours locale={locale} dict={dict} />
      </Row>
    </dl>
  );
}

export function ClinicMap({ locale, dict, className = "" }: { locale: Locale; dict: Dictionary; className?: string }) {
  if (!has.map()) {
    return (
      <div className={`flex items-center justify-center rounded-lg border border-dashed border-line bg-surface p-8 text-center ${className}`}>
        <span className="flex flex-col items-center gap-3 text-muted">
          <MapPin className="size-7 text-teal-ink" aria-hidden="true" />
          <Placeholder>{dict.contactPage.mapPlaceholder}</Placeholder>
        </span>
      </div>
    );
  }
  return (
    <iframe
      src={`${mapEmbedSrc()}&hl=${locale}`}
      title={dict.contactPage.mapTitle}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className={`w-full rounded-lg border border-line bg-surface ${className}`}
    />
  );
}

export function SocialLinks({ dict }: { dict: Dictionary }) {
  if (!has.social()) return <Placeholder>{dict.contactPage.socialPlaceholder}</Placeholder>;
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {clinic.social.map((s) => (
        <li key={s.url}>
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-link">
            {s.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
