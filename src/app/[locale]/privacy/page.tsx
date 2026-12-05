import { PageHeader } from "@/components/page-sections";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">) {
  const locale = (await params).locale as Locale;
  const d = getDictionary(locale).meta;
  return pageMetadata(locale, "/privacy", d.privacyTitle, d.privacyDescription);
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const locale = (await params).locale as Locale;
  const p = getDictionary(locale).privacy;
  return (
    <>
      <PageHeader title={p.title} />
      <section className="section">
        <div className="container-page max-w-3xl">
          <p className="rounded-md border border-gold/60 bg-gold/10 px-4 py-3 text-sm text-navy">{p.draft}</p>
          <div className="mt-10 space-y-8">
            {p.sections.map((s) => (
              <section key={s.title}>
                <h2 className="!text-xl">{s.title}</h2>
                <p className="mt-2">{s.text}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
