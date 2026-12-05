import Link from "next/link";
import { clinic, has, telHref, whatsappHref } from "@/config/clinic";
import { services } from "@/content/services";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { Brand } from "./site-header";

function Placeholderish({ children }: { children: React.ReactNode }) {
  return <span className="text-white/45">{children}</span>;
}

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  const linkCls = "text-white/75 hover:text-white";
  return (
    <footer className="bg-navy-deep text-white/75">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
        <div className="max-w-xs">
          <Brand locale={locale} dark />
          <p className="mt-5 text-[0.95rem]">{dict.footer.about}</p>
          <span className="mt-6 block h-px w-12 bg-gold" aria-hidden="true" />
        </div>

        <nav aria-label={dict.footer.navTitle}>
          <h2 className="text-sm font-semibold !text-white">{dict.footer.navTitle}</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            <li><Link className={linkCls} href={href(locale)}>{dict.nav.home}</Link></li>
            <li><Link className={linkCls} href={href(locale, "/services")}>{dict.nav.services}</Link></li>
            <li><Link className={linkCls} href={href(locale, "/about")}>{dict.nav.about}</Link></li>
            <li><Link className={linkCls} href={href(locale, "/contact")}>{dict.nav.contact}</Link></li>
            <li><Link className={linkCls} href={href(locale, "/appointment")}>{dict.nav.book}</Link></li>
          </ul>
        </nav>

        <nav aria-label={dict.footer.servicesTitle}>
          <h2 className="text-sm font-semibold !text-white">{dict.footer.servicesTitle}</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            {services.map((s) => (
              <li key={s.slug}>
                <Link className={linkCls} href={href(locale, `/services/${s.slug}`)}>{s.title[locale]}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold !text-white">{dict.footer.contactTitle}</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            <li>{has.address() ? clinic.address[locale] : <Placeholderish>{dict.contactPage.addressPlaceholder}</Placeholderish>}</li>
            <li>
              {has.phone() ? (
                <a className={linkCls} href={telHref()} data-track="phone_click" data-placement="footer"><bdi dir="ltr">{clinic.phone}</bdi></a>
              ) : (
                <Placeholderish>{dict.contactPage.phonePlaceholder}</Placeholderish>
              )}
            </li>
            <li>
              {has.whatsapp() ? (
                <a className={linkCls} href={whatsappHref(dict.common.whatsappMessage)} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-placement="footer">
                  {dict.common.whatsapp}
                </a>
              ) : (
                <Placeholderish>{dict.contactPage.whatsappPlaceholder}</Placeholderish>
              )}
            </li>
            <li>
              {has.social() ? (
                <span className="flex flex-wrap gap-x-4 gap-y-1">
                  {clinic.social.map((s) => (
                    <a key={s.url} className={linkCls} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
                  ))}
                </span>
              ) : (
                <Placeholderish>{dict.contactPage.socialPlaceholder}</Placeholderish>
              )}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {clinic.name[locale]}. {dict.footer.rights}
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <span>{dict.footer.stockNote}</span>
            <Link className="hover:text-white" href={href(locale, "/privacy")}>{dict.footer.privacy}</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
