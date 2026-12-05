"use client";

import { useSyncExternalStore } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { clinicToday, CONSULTATION } from "@/lib/validation";
import { track } from "@/lib/analytics";
import { numberLocale } from "@/lib/format";
import type { Locale } from "@/i18n/config";

const noop = () => () => {};

interface Props {
  locale: Locale;
  action: string;
  services: { slug: string; title: string }[];
  closedWeekdays: number[];
  labels: { title: string; text: string; service: string; serviceAny: string; day: string; cont: string; today: string; tomorrow: string };
}

/**
 * A plain GET form to the appointment page: works without JavaScript, and with it adds
 * the next few open days as one-tap choices.
 */
export function QuickBook({ locale, action, services, closedWeekdays, labels }: Props) {
  const today = useSyncExternalStore(noop, () => clinicToday(), () => null);
  const days: { iso: string; top: string; bottom: string }[] = [];
  if (today) {
    const fmtWeekday = new Intl.DateTimeFormat(numberLocale(locale), { weekday: "short", timeZone: "UTC" });
    const fmtDay = new Intl.DateTimeFormat(numberLocale(locale), { day: "numeric", month: "short", timeZone: "UTC" });
    for (let i = 0; days.length < 5 && i < 14; i++) {
      const d = new Date(`${today}T00:00:00Z`);
      d.setUTCDate(d.getUTCDate() + i);
      if (closedWeekdays.includes(d.getUTCDay())) continue;
      days.push({ iso: d.toISOString().slice(0, 10), top: i === 0 ? labels.today : i === 1 ? labels.tomorrow : fmtWeekday.format(d), bottom: fmtDay.format(d) });
    }
  }
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <form action={action} method="get" onSubmit={() => track("booking_start", { placement: "hero_quick_book" })} className="text-white">
      <p className="text-lg font-semibold">{labels.title}</p>
      <p className="mt-1 text-sm text-white/70">{labels.text}</p>

      <label htmlFor="qb-service" className="mt-5 block text-sm font-medium text-white/85">
        {labels.service}
      </label>
      <select id="qb-service" name="service" defaultValue={CONSULTATION} className="field-control mt-1.5 !border-white/20">
        <option value={CONSULTATION}>{labels.serviceAny}</option>
        {services.map((s) => (
          <option key={s.slug} value={s.slug}>
            {s.title}
          </option>
        ))}
      </select>

      <fieldset className="mt-4">
        <legend className="text-sm font-medium text-white/85">{labels.day}</legend>
        <div className="mt-1.5 grid min-h-[3.75rem] grid-cols-4 gap-1.5 sm:grid-cols-5">
          {days.map((d, i) => (
            <label key={d.iso} className="cursor-pointer max-sm:[&:nth-child(5)]:hidden">
              <input type="radio" name="date" value={d.iso} defaultChecked={i === 0} aria-label={`${d.top} ${d.bottom}`} className="peer sr-only" />
              <span className="flex h-full flex-col items-center justify-center rounded-sm border border-white/20 px-1 py-2 text-center leading-tight transition-colors peer-checked:border-white peer-checked:bg-white peer-checked:text-navy peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-teal hover:border-white/50">
                <span className="text-[0.8rem] font-semibold">{d.top}</span>
                <span className="mt-0.5 text-[0.72rem] opacity-75">{d.bottom}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <button type="submit" className="btn btn-on-dark mt-5 w-full">
        {labels.cont}
        <Arrow className="size-4.5" aria-hidden="true" />
      </button>
    </form>
  );
}
