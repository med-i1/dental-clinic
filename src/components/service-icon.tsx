/** Line icons drawn for this site (24×24, 1.5 stroke). Lucide has no dental set. */
const TOOTH =
  "M8 3.5C5.6 3.5 4 5.3 4 7.9c0 2.1.8 3.7 1.4 5.5.6 1.9.8 4 1.3 5.9.3 1.3.9 2.2 1.7 2.2 1 0 1.3-1.1 1.6-2.6.3-1.6.7-3.4 2-3.4s1.7 1.8 2 3.4c.3 1.5.6 2.6 1.6 2.6.8 0 1.4-.9 1.7-2.2.5-1.9.7-4 1.3-5.9.6-1.8 1.4-3.4 1.4-5.5 0-2.6-1.6-4.4-4-4.4-1.8 0-2.6.9-4 .9s-2.2-.9-4-.9z";
const CROWN_ONLY = "M8 3.5C5.6 3.5 4 5.3 4 7.9c0 1.1.2 2 .5 2.8h15c.3-.8.5-1.7.5-2.8 0-2.6-1.6-4.4-4-4.4-1.8 0-2.6.9-4 .9s-2.2-.9-4-.9z";

const icons = {
  implant: (
    <>
      <path d={CROWN_ONLY} />
      <path d="M8.8 13.2h6.4M9.4 15.7h5.2M10.1 18.2h3.8M12 10.7v10.8" />
    </>
  ),
  cosmetic: (
    <>
      <path d={TOOTH} transform="translate(1.6 2.6) scale(.82)" />
      <path d="M19.6 1.6l.55 1.35 1.35.55-1.35.55-.55 1.35-.55-1.35-1.35-.55 1.35-.55z" fill="currentColor" stroke="none" />
    </>
  ),
  whitening: (
    <>
      <path d={TOOTH} transform="translate(2.4 4) scale(.8)" />
      <path d="M12 1.2v2.1M6.3 2.6l1.1 1.5M17.7 2.6l-1.1 1.5" />
    </>
  ),
  braces: (
    <>
      <path d={TOOTH} />
      <path d="M1.8 9.6h20.4" />
      <rect x="9.9" y="8.1" width="4.2" height="3" rx=".6" fill="var(--icon-fill, #fff)" />
    </>
  ),
  rootCanal: (
    <>
      <path d={TOOTH} />
      <path d="M10.1 8.4c0 3.1-.4 5.6-1.1 8.6M13.9 8.4c0 3.1.4 5.6 1.1 8.6" />
    </>
  ),
  cleaning: (
    <>
      <path d={TOOTH} />
      <path d="M7 8.6c.2-1.3 1-2.2 2.3-2.5" />
    </>
  ),
  pediatric: (
    <>
      <path d={TOOTH} transform="translate(2.4 3) scale(.8)" />
      <path d="M9.6 11c.7.8 1.5 1.2 2.4 1.2s1.7-.4 2.4-1.2" />
    </>
  ),
  crown: (
    <>
      <path d={TOOTH} />
      <path d={CROWN_ONLY} fill="currentColor" fillOpacity=".14" />
    </>
  ),
};

export type ServiceIconName = keyof typeof icons;

export function ServiceIcon({ name, className = "size-8" }: { name: ServiceIconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {icons[name]}
    </svg>
  );
}

export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true" className={className}>
      <rect width="36" height="36" rx="7" fill="#12304a" />
      <path d={TOOTH} transform="translate(6 6.4)" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M13.4 30.5h9.2" stroke="#c6a66b" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 2.2a9.7 9.7 0 0 0-8.3 14.7L2.3 21.8l5-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7c-1.5 0-2.9-.4-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Z" />
      <path d="M8.9 7.2c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.4l.8 1.9c.1.2 0 .4-.1.6l-.5.6c-.1.2-.2.3 0 .6.6 1 1.5 1.9 2.6 2.4.2.1.4.1.6-.1l.7-.8c.2-.2.3-.2.6-.1l1.8.9c.2.1.4.2.4.4 0 .6-.2 1.3-.8 1.7-.6.4-1.6.6-2.8.2-2-.7-3.7-2.4-4.7-4.3-.6-1.1-.7-2.1-.4-2.9Z" />
    </svg>
  );
}
