export function SectionHeading({ title, text, id, align = "start", children }: { title: string; text?: string; id?: string; align?: "start" | "center"; children?: React.ReactNode }) {
  return (
    <div className={`flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${align === "center" ? "items-center text-center md:flex-col md:items-center" : ""}`}>
      <div className="max-w-2xl">
        <h2 id={id}>{title}</h2>
        {text && <p className="lede mt-3">{text}</p>}
      </div>
      {children}
    </div>
  );
}
