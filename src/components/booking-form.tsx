"use client";

import Link from "next/link";
import { useId, useState, useSyncExternalStore } from "react";
import { Send } from "lucide-react";
import { timeWindows } from "@/config/clinic";
import { track } from "@/lib/analytics";
import { CONSULTATION, clinicToday, LIMITS, maxBookingDate, serviceIds, validateAppointment, type AppointmentInput, type ErrorCode } from "@/lib/validation";
import type { Locale } from "@/i18n/config";
import { ErrorBanner, Field, Honeypot, NotConfiguredPanel, SuccessPanel, errorText, useSubmit, type FormDict } from "./form-kit";

const noop = () => () => {};
type Key = keyof AppointmentInput;
const FIELD_ORDER: Key[] = ["name", "phone", "service", "date", "time", "notes"];

export interface BookingFormProps {
  locale: Locale;
  dict: FormDict;
  services: { slug: string; title: string }[];
  privacy: { text: string; link: string; href: string };
  /** Phone/WhatsApp buttons rendered on the server, shown if online booking isn't configured. */
  contact?: React.ReactNode;
  initial?: Partial<Pick<AppointmentInput, "service" | "date">>;
}

export function BookingForm({ locale, dict, services, privacy, contact, initial }: BookingFormProps) {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  // Dates depend on "today" in Cairo, so they are only computed in the browser.
  const today = useSyncExternalStore(noop, () => clinicToday(), () => null);
  const max = useSyncExternalStore(noop, () => maxBookingDate(), () => null);

  const blank: AppointmentInput = {
    name: "",
    phone: "",
    service: initial?.service && serviceIds.includes(initial.service) ? initial.service : "",
    date: initial?.date && /^\d{4}-\d{2}-\d{2}$/.test(initial.date) ? initial.date : "",
    time: "",
    notes: "",
  };
  const [values, setValues] = useState<AppointmentInput>(blank);
  const [errors, setErrors] = useState<Partial<Record<Key, ErrorCode>>>({});
  const [summary, setSummary] = useState(0);
  const { state, setState, serverErrors, submit, markStarted } = useSubmit<Key>("/api/appointments", dict, locale);
  const allErrors = { ...errors, ...serverErrors };

  const set = (k: Key) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    markStarted();
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (allErrors[k]) setErrors((prev) => ({ ...prev, [k]: validateAppointment(next).errors[k] }));
  };
  const blur = (k: Key) => () => {
    if (values[k] === "" && k !== "notes") return; // don't nag about empty fields until submit
    setErrors((prev) => ({ ...prev, [k]: validateAppointment(values).errors[k] }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = validateAppointment(values);
    setErrors(result.errors);
    const bad = FIELD_ORDER.filter((k) => result.errors[k]);
    setSummary(bad.length);
    if (bad.length) {
      document.getElementById(id(bad[0]))?.focus();
      return;
    }
    const honeypot = (new FormData(e.currentTarget).get("website") as string) ?? "";
    const ok = await submit(values as unknown as Record<string, string>, honeypot);
    if (ok) track("appointment_submit", { service: values.service, time: values.time });
  }

  if (state.kind === "success") {
    return (
      <SuccessPanel
        title={dict.status.successAppointmentTitle}
        text={dict.status.successAppointmentText.replace("{phone}", values.phone)}
        referenceLabel={dict.status.reference}
        reference={state.reference}
        againLabel={dict.status.another}
        onAgain={() => {
          setValues(blank);
          setErrors({});
          setState({ kind: "idle" });
        }}
      />
    );
  }

  const err = (k: Key) => errorText(dict, allErrors[k], k === "notes" ? LIMITS.notes : undefined);
  const busy = state.kind === "submitting";
  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form noValidate onSubmit={onSubmit} onFocus={markStarted} className="relative grid gap-5 sm:grid-cols-2" aria-busy={busy}>
      <Honeypot />
      {summary > 0 && errorCount > 0 && (
        <div className="sm:col-span-2">
          <ErrorBanner message={dict.errors.summary.replace("{n}", String(errorCount))} />
        </div>
      )}

      <Field id={id("name")} label={dict.name} error={err("name")} className="sm:col-span-2">
        {(a) => <input {...a} name="name" type="text" autoComplete="name" maxLength={LIMITS.name} placeholder={dict.namePlaceholder} value={values.name} onChange={set("name")} onBlur={blur("name")} className="field-control" />}
      </Field>

      <Field id={id("phone")} label={dict.phone} error={err("phone")} hint={dict.phoneHint} className="sm:col-span-2">
        {(a) => (
          <input {...a} name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" maxLength={20} placeholder={dict.phonePlaceholder} value={values.phone} onChange={set("phone")} onBlur={blur("phone")} className="field-control text-start rtl:text-end" />
        )}
      </Field>

      <Field id={id("service")} label={dict.service} error={err("service")} className="sm:col-span-2">
        {(a) => (
          <select {...a} name="service" value={values.service} onChange={set("service")} onBlur={blur("service")} className="field-control">
            <option value="" disabled>
              {dict.servicePlaceholder}
            </option>
            <option value={CONSULTATION}>{dict.serviceConsultation}</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
        )}
      </Field>

      <Field id={id("date")} label={dict.date} error={err("date")}>
        {(a) => <input {...a} name="date" type="date" min={today ?? undefined} max={max ?? undefined} value={values.date} onChange={set("date")} onBlur={blur("date")} className="field-control" />}
      </Field>

      <Field id={id("time")} label={dict.time} error={err("time")}>
        {(a) => (
          <select {...a} name="time" value={values.time} onChange={set("time")} onBlur={blur("time")} className="field-control">
            <option value="" disabled>
              {dict.timePlaceholder}
            </option>
            {timeWindows.map((w) => (
              <option key={w.id} value={w.id}>
                {w.label[locale]}
              </option>
            ))}
          </select>
        )}
      </Field>

      <Field id={id("notes")} label={dict.notes} optional={dict.optional} error={err("notes")} className="sm:col-span-2">
        {(a) => <textarea {...a} name="notes" rows={3} maxLength={LIMITS.notes} placeholder={dict.notesPlaceholder} value={values.notes} onChange={set("notes")} onBlur={blur("notes")} className="field-control" />}
      </Field>

      <div className="space-y-4 sm:col-span-2" aria-live="polite">
        {state.kind === "not_configured" && <NotConfiguredPanel dict={dict} contact={contact} />}
        {state.kind === "error" && <ErrorBanner message={state.message} />}
      </div>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={busy} className="btn btn-primary w-full sm:w-auto">
          <Send className="size-4.5 rtl:-scale-x-100" aria-hidden="true" />
          {busy ? dict.submitting : dict.submitAppointment}
        </button>
        <p className="text-sm text-muted">
          {privacy.text}{" "}
          <Link href={privacy.href} className="text-link">
            {privacy.link}
          </Link>
        </p>
      </div>
    </form>
  );
}
