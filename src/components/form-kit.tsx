"use client";

import { useRef, useState } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import type { Dictionary } from "@/i18n";
import type { ErrorCode } from "@/lib/validation";
import { LIMITS } from "@/lib/validation";
import type { Locale } from "@/i18n/config";

export type FormDict = Dictionary["form"];

export const errorText = (dict: FormDict, code: ErrorCode | undefined, max?: number) =>
  code ? dict.errors[code].replace("{max}", String(max ?? "")) : undefined;

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: string;
  children: (aria: { id: string; "aria-invalid"?: true; "aria-describedby"?: string }) => React.ReactNode;
  className?: string;
}

/** Label + control + hint/error, wired up with ids so screen readers announce the message. */
export function Field({ id, label, error, hint, optional, children, className = "" }: FieldProps) {
  const describedBy = [hint && !error && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label} {optional && <span className="field-optional">({optional})</span>}
      </label>
      {children({ id, ...(error ? { "aria-invalid": true as const } : {}), ...(describedBy ? { "aria-describedby": describedBy } : {}) })}
      {hint && !error && (
        <p id={`${id}-hint`} className="field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

/** Hidden from people; bots that fill every field reveal themselves. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute start-0 top-0 size-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)]">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

export type SubmitState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; reference: string }
  | { kind: "not_configured" }
  | { kind: "error"; message: string };

/** Posts JSON to an API route and maps every outcome to a state the UI can explain. */
export function useSubmit<K extends string>(endpoint: string, dict: FormDict, locale: Locale) {
  const [state, setState] = useState<SubmitState>({ kind: "idle" });
  const [serverErrors, setServerErrors] = useState<Partial<Record<K, ErrorCode>>>({});
  const startedAt = useRef<number | null>(null);
  const markStarted = () => {
    if (startedAt.current === null) startedAt.current = Date.now();
  };

  async function submit(values: Record<string, string>, honeypot: string) {
    setState({ kind: "submitting" });
    setServerErrors({});
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot, startedAt: startedAt.current ?? 0, locale }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; reference?: string; errors?: Partial<Record<K, ErrorCode>> };
      if (res.ok && body.ok) return setState({ kind: "success", reference: body.reference ?? "" }), true;
      if (body.code === "validation" && body.errors) {
        setServerErrors(body.errors);
        setState({ kind: "idle" });
        return false;
      }
      if (body.code === "not_configured") return setState({ kind: "not_configured" }), false;
      if (body.code === "rate_limited") return setState({ kind: "error", message: dict.status.rateLimited }), false;
      if (body.code === "rejected") return setState({ kind: "error", message: dict.status.rejected }), false;
      setState({ kind: "error", message: dict.status.server });
      return false;
    } catch {
      setState({ kind: "error", message: dict.status.network });
      return false;
    }
  }

  return { state, setState, serverErrors, submit, markStarted };
}

export function SuccessPanel({ title, text, referenceLabel, reference, againLabel, onAgain }: { title: string; text: string; referenceLabel: string; reference: string; againLabel: string; onAgain: () => void }) {
  return (
    <div role="status" className="rounded-lg border border-teal/40 bg-teal-wash p-6 sm:p-8">
      <CheckCircle2 className="size-9 text-teal-ink" aria-hidden="true" />
      <h3 tabIndex={-1} className="mt-4 text-xl outline-none" ref={(el) => el?.focus()}>
        {title}
      </h3>
      <p className="mt-2">{text}</p>
      {reference && (
        <p className="mt-4 text-sm text-muted">
          {referenceLabel}: <bdi dir="ltr" className="font-semibold tracking-wider text-navy">{reference}</bdi>
        </p>
      )}
      <button type="button" onClick={onAgain} className="btn btn-secondary mt-6">
        {againLabel}
      </button>
    </div>
  );
}

export function NotConfiguredPanel({ dict, contact }: { dict: FormDict; contact?: React.ReactNode }) {
  return (
    <div role="alert" className="rounded-lg border border-gold/60 bg-gold/10 p-5">
      <p className="flex items-center gap-2 font-semibold text-navy">
        <AlertTriangle className="size-5 shrink-0 text-[#8a6a2c]" aria-hidden="true" />
        {dict.status.notConfiguredTitle}
      </p>
      <p className="mt-2 text-[0.95rem]">{dict.status.notConfiguredText}</p>
      {contact ? (
        <div className="mt-4">
          <p className="text-sm font-medium text-navy">{dict.status.notConfiguredContact}</p>
          <div className="mt-2 flex flex-wrap gap-2">{contact}</div>
        </div>
      ) : (
        <p className="mt-2 text-sm text-muted">{dict.status.notConfiguredNoContact}</p>
      )}
    </div>
  );
}

export function ErrorBanner({ message }: { message: string }) {
  return (
    <p role="alert" className="flex items-start gap-2 rounded-md border border-danger/30 bg-danger-wash px-4 py-3 text-[0.95rem] text-danger">
      <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export { LIMITS };
