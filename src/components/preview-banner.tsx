import { isClinicReady } from "@/config/clinic";
import type { Dictionary } from "@/i18n";

/** Shown until the clinic's essential details are filled in, so nobody mistakes the preview for the live site. */
export function PreviewBanner({ dict }: { dict: Dictionary }) {
  if (isClinicReady()) return null;
  return (
    <div role="note" className="bg-gold/15 text-[0.82rem] leading-snug text-navy">
      <p className="container-page py-2">{dict.common.previewBanner}</p>
    </div>
  );
}
