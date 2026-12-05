"use client";

import Script from "next/script";
import { useEffect } from "react";
import { track, type ConversionEvent } from "@/lib/analytics";

/**
 * Tracks clicks on any element with data-track="<event>" (phone and WhatsApp links rendered on
 * the server), and loads Google Tag Manager when NEXT_PUBLIC_GTM_ID is set.
 */
export function Analytics({ gtmId }: { gtmId: string }) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      track(el.dataset.track as ConversionEvent, { placement: el.dataset.placement });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!gtmId) return null;
  return (
    <Script id="gtm" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId.replace(/[^A-Z0-9-]/gi, "")}');`}
    </Script>
  );
}
