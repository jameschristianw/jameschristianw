export function SectionLabel({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <p id={id} className="font-mono text-sm font-medium tracking-wide text-accent-ink uppercase">
      {children}
    </p>
  );
}
