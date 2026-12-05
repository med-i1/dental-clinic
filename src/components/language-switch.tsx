"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import type { Locale } from "@/i18n/config";

/** Links to the same page in the other language and remembers the choice for "/". */
export function LanguageSwitch({ target, label, title, className = "" }: { target: Locale; label: string; title: string; className?: string }) {
  const pathname = usePathname() || "/";
  const rest = pathname.replace(/^\/(ar|en)(?=\/|$)/, "");
  return (
    <Link
      href={`/${target}${rest}`}
      hrefLang={target}
      lang={target}
      title={title}
      onClick={() => {
        document.cookie = `locale=${target}; path=/; max-age=31536000; samesite=lax`;
      }}
      className={`inline-flex min-h-11 items-center gap-1.5 rounded-md px-2.5 text-sm font-semibold text-navy hover:bg-surface ${className}`}
    >
      <Languages className="size-4" aria-hidden="true" />
      {label}
    </Link>
  );
}
