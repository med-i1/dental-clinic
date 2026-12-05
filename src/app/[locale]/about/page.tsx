import { BadgeCheck, Cpu } from "lucide-react";
import { DoctorsGrid } from "@/components/doctors";
import { CtaBand, PageHeader } from "@/components/page-sections";
import { Photo } from "@/components/photo";
import { MaybePlaceholder, Placeholder } from "@/components/placeholder";
import { clinic } from "@/config/clinic";
import { photos } from "@/content/media";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">) {
  const locale = (await params).locale as Locale;
  const d = getDictionary(locale).meta;
  return pageMetadata(locale, "/about", d.aboutTitle, d.aboutDescription);
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = (await params).locale as Locale;
  const dict = getDictionary(locale);
  const a = dict.aboutPage;
  const credentials = clinic.credentials[locale];

  return (
    <>
      <PageHeader title={a.title} text={<MaybePlaceholder text={a.intro} />} />

      <section aria-labelledby="story" className="section">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <h2 id="story">{a.storyTitle}</h2>
            <div className="mt-5 space-y-4">
              {a.story.map((p) => (
                <p key={p}>
                  <MaybePlaceholder text={p} />
                </p>
              ))}
            </div>
            <dl className="mt-10 grid gap-8 sm:grid-cols-2">
              <div className="border-t-2 border-teal pt-4">
                <dt className="font-semibold text-navy">{a.missionTitle}</dt>
                <dd className="mt-2 text-[0.95rem] text-muted">{a.mission}</dd>
              </div>
              <div className="border-t-2 border-gold pt-4">
                <dt className="font-semibold text-navy">{a.visionTitle}</dt>
                <dd className="mt-2 text-[0.95rem] text-muted">{a.vision}</dd>
              </div>
            </dl>
          </div>
          <Photo photo={photos.treatmentRoom} locale={locale} stockLabel={dict.common.stockPhoto} sizes="(min-width: 1024px) 42vw, 100vw" className="aspect-[4/3] rounded-lg lg:col-span-5 lg:col-start-8" />
        </div>
      </section>

      <section aria-labelledby="team" className="section bg-surface">
        <div className="container-page">
          <h2 id="team">{a.teamTitle}</h2>
          <div className="mt-10">
            <DoctorsGrid locale={locale} />
          </div>
        </div>
      </section>

      <section aria-labelledby="facilities" className="section">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="facilities">{a.facilitiesTitle}</h2>
            <p className="lede mt-3">{a.facilitiesText}</p>
            <Photo photo={photos.chair} locale={locale} stockLabel={dict.common.stockPhoto} sizes="(min-width: 1024px) 38vw, 100vw" className="mt-8 aspect-[4/3] rounded-lg" />
          </div>
          <div className="space-y-12 lg:col-span-6 lg:col-start-7">
            <dl className="grid gap-6 sm:grid-cols-2">
              {a.facilities.map((f) => (
                <div key={f.title} className="border-t border-line pt-4">
                  <dt className="font-semibold text-navy">{f.title}</dt>
                  <dd className="mt-1.5 text-[0.95rem]">
                    <MaybePlaceholder text={f.text} />
                  </dd>
                </div>
              ))}
            </dl>

            <div>
              <h2 className="flex items-center gap-2.5 !text-xl">
                <Cpu className="size-5 text-teal-ink" aria-hidden="true" />
                {a.technologyTitle}
              </h2>
              <p className="mt-2 text-sm text-muted">{a.technologyText}</p>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {a.technologyItems.map((t) => (
                  <li key={t} className="py-3">
                    <MaybePlaceholder text={t} />
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="flex items-center gap-2.5 !text-xl">
                <BadgeCheck className="size-5 text-teal-ink" aria-hidden="true" />
                {a.credentialsTitle}
              </h2>
              {credentials.length ? (
                <ul className="mt-4 space-y-2">
                  {credentials.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3">
                  <Placeholder>{a.credentialsEmpty}</Placeholder>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <CtaBand locale={locale} dict={dict} title={dict.home.bookingTitle} text={dict.home.bookingText} button={dict.common.bookNow} />
    </>
  );
}
