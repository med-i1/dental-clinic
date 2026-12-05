import { Phone } from "lucide-react";
import { clinic, has, telHref, whatsappHref } from "@/config/clinic";
import type { Dictionary } from "@/i18n";
import { WhatsAppIcon } from "./service-icon";

type Variant = "secondary" | "on-dark" | "plain";

/** Phone and WhatsApp buttons. Render nothing until the clinic's numbers are set. */
export function PhoneLink({ dict, placement, variant = "secondary", label }: { dict: Dictionary; placement: string; variant?: Variant; label?: string }) {
  if (!has.phone()) return null;
  const cls = variant === "plain" ? "text-link inline-flex items-center gap-2" : `btn ${variant === "on-dark" ? "btn-on-dark" : "btn-secondary"}`;
  return (
    <a href={telHref()} className={cls} data-track="phone_click" data-placement={placement}>
      <Phone className="size-4.5" aria-hidden="true" />
      <span>{label ?? dict.common.call}</span>
      {variant === "plain" && <bdi dir="ltr">{clinic.phone}</bdi>}
    </a>
  );
}

export function WhatsAppLink({ dict, placement, variant = "secondary", label }: { dict: Dictionary; placement: string; variant?: Variant; label?: string }) {
  if (!has.whatsapp()) return null;
  const cls = variant === "plain" ? "text-link inline-flex items-center gap-2" : `btn ${variant === "on-dark" ? "btn-on-dark" : "btn-secondary"}`;
  return (
    <a href={whatsappHref(dict.common.whatsappMessage)} target="_blank" rel="noopener noreferrer" className={cls} data-track="whatsapp_click" data-placement={placement}>
      <WhatsAppIcon className="size-5 text-[#1f9d55]" />
      <span>{label ?? dict.common.whatsappUs}</span>
    </a>
  );
}
