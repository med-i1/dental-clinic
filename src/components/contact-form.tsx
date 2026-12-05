"use client";

import { useId, useState } from "react";
import { Send } from "lucide-react";
import { track } from "@/lib/analytics";
import { LIMITS, validateContact, type ContactInput, type ErrorCode } from "@/lib/validation";
import type { Locale } from "@/i18n/config";
import { ErrorBanner, Field, Honeypot, NotConfiguredPanel, SuccessPanel, errorText, useSubmit, type FormDict } from "./form-kit";

type Key = keyof ContactInput;
const ORDER: Key[] = ["name", "phone", "email", "message"];
const blank: ContactInput = { name: "", phone: "", email: "", message: "" };

export function ContactForm({ locale, dict, contact }: { locale: Locale; dict: FormDict; contact?: React.ReactNode }) {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [values, setValues] = useState<ContactInput>(blank);
  const [errors, setErrors] = useState<Partial<Record<Key, ErrorCode>>>({});
  const { state, setState, serverErrors, submit, markStarted } = useSubmit<Key>("/api/contact", dict, locale);
  const allErrors = { ...errors, ...serverErrors };

  const set = (k: Key) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    markStarted();
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (allErrors[k]) setErrors((prev) => ({ ...prev, [k]: validateContact(next).errors[k] }));
  };
  const blur = (k: Key) => () => {
    if (values[k] === "") return;
    setErrors((prev) => ({ ...prev, [k]: validateContact(values).errors[k] }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = validateContact(values);
    setErrors(result.errors);
    const bad = ORDER.filter((k) => result.errors[k]);
    if (bad.length) {
      document.getElementById(id(bad[0]))?.focus();
      return;
    }
    const honeypot = (new FormData(e.currentTarget).get("website") as string) ?? "";
    if (await submit(values as unknown as Record<string, string>, honeypot)) track("contact_submit");
  }

  if (state.kind === "success") {
    return (
      <SuccessPanel
        title={dict.status.successContactTitle}
        text={dict.status.successContactText}
        referenceLabel={dict.status.reference}
        reference={state.reference}
        againLabel={dict.status.another}
        onAgain={() => {
          setValues(blank);
          setState({ kind: "idle" });
        }}
      />
    );
  }

  const err = (k: Key) => errorText(dict, allErrors[k], k === "message" ? LIMITS.message : undefined);
  const busy = state.kind === "submitting";

  return (
    <form noValidate onSubmit={onSubmit} onFocus={markStarted} className="relative grid gap-5 sm:grid-cols-2" aria-busy={busy}>
      <Honeypot />
      <Field id={id("name")} label={dict.name} error={err("name")} className="sm:col-span-2">
        {(a) => <input {...a} name="name" autoComplete="name" maxLength={LIMITS.name} value={values.name} onChange={set("name")} onBlur={blur("name")} className="field-control" />}
      </Field>
      <Field id={id("phone")} label={dict.phone} error={err("phone")}>
        {(a) => <input {...a} name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" maxLength={20} placeholder={dict.phonePlaceholder} value={values.phone} onChange={set("phone")} onBlur={blur("phone")} className="field-control text-start rtl:text-end" />}
      </Field>
      <Field id={id("email")} label={dict.email} optional={dict.optional} error={err("email")}>
        {(a) => <input {...a} name="email" type="email" inputMode="email" autoComplete="email" dir="ltr" maxLength={LIMITS.email} value={values.email} onChange={set("email")} onBlur={blur("email")} className="field-control text-start rtl:text-end" />}
      </Field>
      <Field id={id("message")} label={dict.message} error={err("message")} className="sm:col-span-2">
        {(a) => <textarea {...a} name="message" rows={5} maxLength={LIMITS.message} placeholder={dict.messagePlaceholder} value={values.message} onChange={set("message")} onBlur={blur("message")} className="field-control" />}
      </Field>
      <div className="space-y-4 sm:col-span-2" aria-live="polite">
        {state.kind === "not_configured" && <NotConfiguredPanel dict={dict} contact={contact} />}
        {state.kind === "error" && <ErrorBanner message={state.message} />}
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={busy} className="btn btn-primary w-full sm:w-auto">
          <Send className="size-4.5 rtl:-scale-x-100" aria-hidden="true" />
          {busy ? dict.submitting : dict.submitContact}
        </button>
      </div>
    </form>
  );
}
