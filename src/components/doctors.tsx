import Image from "next/image";
import { UserRound } from "lucide-react";
import { doctors } from "@/content/doctors";
import type { Locale } from "@/i18n/config";
import { MaybePlaceholder } from "./placeholder";

export function DoctorsGrid({ locale }: { locale: Locale }) {
  return (
    <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {doctors.map((d, i) => (
        <li key={i}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface">
            {d.photo ? (
              <Image src={d.photo} alt={d.name[locale]} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 border border-dashed border-line text-muted">
                <UserRound className="size-14 text-[#b7c4cd]" strokeWidth={1.2} aria-hidden="true" />
                <span className="placeholder-text text-sm">{locale === "ar" ? "[صورة الطبيب]" : "[Doctor's photo]"}</span>
              </div>
            )}
          </div>
          <h3 className="mt-5">
            <MaybePlaceholder text={d.name[locale]} />
          </h3>
          <p className="mt-0.5 font-medium text-teal-ink">
            <MaybePlaceholder text={d.specialty[locale]} />
          </p>
          <ul className="mt-3 space-y-0.5 text-sm text-muted">
            {d.qualifications[locale].map((q) => (
              <li key={q}>
                <MaybePlaceholder text={q} />
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[0.95rem]">
            <MaybePlaceholder text={d.bio[locale]} />
          </p>
        </li>
      ))}
    </ul>
  );
}
