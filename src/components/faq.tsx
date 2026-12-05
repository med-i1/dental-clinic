import { Plus } from "lucide-react";
import { MaybePlaceholder } from "./placeholder";

/** Native <details> accordion: works without JavaScript and is keyboard accessible. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-semibold text-navy [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus className="size-5 shrink-0 text-teal-ink transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="max-w-2xl pb-6 text-muted">
            <AnswerText text={item.a} />
          </p>
        </details>
      ))}
    </div>
  );
}

function AnswerText({ text }: { text: string }) {
  const m = text.match(/^(\[[^\]]+\])([\s\S]*)$/);
  if (!m) return <>{text}</>;
  return (
    <>
      <MaybePlaceholder text={m[1]} />
      {m[2]}
    </>
  );
}
