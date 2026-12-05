/** Marks content the clinic hasn't supplied yet, so it can't be mistaken for real information. */
export function Placeholder({ children }: { children: React.ReactNode }) {
  return <span className="placeholder-text">{children}</span>;
}

/** Renders text, wrapping it as a placeholder when it is a "[...]" marker. */
export function MaybePlaceholder({ text }: { text: string }) {
  return /^\[.*\]/.test(text.trim()) ? <Placeholder>{text}</Placeholder> : <>{text}</>;
}
