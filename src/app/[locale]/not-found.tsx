import Link from "next/link";
import { getDictionary } from "@/i18n";

// not-found has no params; Arabic is the site's primary language, with an English line under it.
export default function NotFound() {
  const ar = getDictionary("ar").notFound;
  const en = getDictionary("en").notFound;
  return (
    <section className="section">
      <div className="container-page max-w-xl text-center">
        <p className="text-6xl font-semibold text-line tabular-nums">404</p>
        <h1 className="mt-4 !text-2xl">{ar.title}</h1>
        <p className="mt-2 text-muted">{ar.text}</p>
        <p lang="en" dir="ltr" className="mt-1 text-sm text-muted">{en.title}</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/ar" className="btn btn-primary">{ar.home}</Link>
          <Link href="/en" className="btn btn-secondary" lang="en">{en.home}</Link>
        </div>
      </div>
    </section>
  );
}
