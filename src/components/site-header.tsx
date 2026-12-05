import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { clinic } from "@/config/clinic";
import { href, otherLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { LanguageSwitch } from "./language-switch";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";
import { LogoMark } from "./service-icon";
import { PhoneLink, WhatsAppLink } from "./contact-links";

export function Brand({ locale, dark = false }: { locale: Locale; dark?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className="size-9 shrink-0" />
      <span className="flex flex-col leading-tight">
        <span className={`font-semibold ${dark ? "text-white" : "text-navy"}`}>{clinic.name[locale]}</span>
        <span className={`text-xs ${dark ? "text-white/65" : "text-muted"}`}>{clinic.tagline[locale]}</span>
      </span>
    </span>
  );
}

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items = [
    { href: href(locale), label: dict.nav.home },
    { href: href(locale, "/services"), label: dict.nav.services },
    { href: href(locale, "/about"), label: dict.nav.about },
    { href: href(locale, "/contact"), label: dict.nav.contact },
  ];
  const target = otherLocale(locale);

  return (
    <header className="sticky top-0 z-50 h-[var(--header-h)] border-b border-line bg-canvas/95 backdrop-blur supports-[backdrop-filter]:bg-canvas/85">
      <div className="container-page flex h-full items-center justify-between gap-4">
        <Link href={href(locale)} className="rounded-md" aria-label={`${clinic.name[locale]} — ${dict.nav.home}`}>
          <Brand locale={locale} />
        </Link>

        <nav aria-label={dict.nav.menu} className="hidden lg:block">
          <NavLinks items={items} />
        </nav>

        <div className="flex items-center gap-1.5">
          <LanguageSwitch target={target} label={dict.nav.switchLanguage} title={dict.nav.switchLanguageLabel} className="hidden sm:inline-flex" />
          <Link href={href(locale, "/appointment")} className="btn btn-primary hidden !min-h-11 sm:inline-flex">
            <CalendarCheck className="size-4.5" aria-hidden="true" />
            {dict.nav.book}
          </Link>
          <MobileMenu
            items={items}
            labels={{ menu: dict.nav.menu, close: dict.nav.close }}
            footer={
              <>
                <Link href={href(locale, "/appointment")} className="btn btn-primary w-full">
                  <CalendarCheck className="size-4.5" aria-hidden="true" />
                  {dict.nav.book}
                </Link>
                <PhoneLink dict={dict} placement="mobile_menu" />
                <WhatsAppLink dict={dict} placement="mobile_menu" />
                <LanguageSwitch target={target} label={dict.nav.switchLanguage} title={dict.nav.switchLanguageLabel} className="justify-center sm:hidden" />
              </>
            }
          />
        </div>
      </div>
    </header>
  );
}
