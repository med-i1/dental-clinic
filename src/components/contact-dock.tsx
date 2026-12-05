import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { has, telHref, whatsappHref } from "@/config/clinic";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { WhatsAppIcon } from "./service-icon";

/**
 * Persistent contact: a bottom action bar on phones, a floating WhatsApp button on larger screens.
 * Phone/WhatsApp actions only appear once the clinic's numbers are configured.
 */
export function ContactDock({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const wa = has.whatsapp();
  const tel = has.phone();
  return (
    <>
      <div data-dock className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-canvas/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        <div className="flex items-stretch gap-2 px-3 py-2.5">
          <Link href={href(locale, "/appointment")} className="dock-book btn btn-primary flex-1" data-track="booking_start" data-placement="mobile_dock">
            <CalendarCheck className="size-4.5" aria-hidden="true" />
            {dict.nav.book}
          </Link>
          {tel && (
            <a href={telHref()} className="btn btn-secondary !px-4" data-track="phone_click" data-placement="mobile_dock" aria-label={dict.common.call}>
              <Phone className="size-5" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">{dict.common.callNow}</span>
            </a>
          )}
          {wa && (
            <a href={whatsappHref(dict.common.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-secondary !px-4" data-track="whatsapp_click" data-placement="mobile_dock" aria-label={dict.common.whatsappUs}>
              <WhatsAppIcon className="size-5 text-[#1f9d55]" />
            </a>
          )}
        </div>
      </div>

      {wa && (
        <a
          href={whatsappHref(dict.common.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp_click"
          data-placement="floating"
          aria-label={dict.common.whatsappUs}
          className="fixed bottom-6 end-6 z-40 hidden size-14 items-center justify-center rounded-full bg-[#1f9d55] text-white shadow-[0_6px_20px_-6px_rgba(18,48,74,0.45)] transition-transform hover:scale-105 md:flex"
        >
          <WhatsAppIcon className="size-7" />
        </a>
      )}
    </>
  );
}
