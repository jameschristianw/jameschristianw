/**
 * Clients → API → services, drawn with boxes instead of box-drawing characters
 * so it lines up in any font. Stacks vertically on small screens.
 */
export function ArchitectureDiagram({
  clients,
  api,
  services,
  label,
}: {
  clients: string[];
  api: string;
  services: string[];
  /** Text alternative read by screen readers. */
  label: string;
}) {
  return (
    <figure
      role="img"
      aria-label={label}
      className="my-8 rounded-[var(--radius-card)] border border-line bg-card p-6 font-mono text-sm text-ink"
    >
      <div aria-hidden="true" className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
        <Column items={clients} />
        <Arrow />
        <Box strong>{api}</Box>
        <Arrow />
        <Column items={services} />
      </div>
    </figure>
  );
}

function Column({ items }: { items: string[] }) {
  return (
    <div className="flex flex-col gap-2 md:flex-1">
      {items.map((item) => (
        <Box key={item}>{item}</Box>
      ))}
    </div>
  );
}

function Box({ children, strong = false }: { children: React.ReactNode; strong?: boolean }) {
  return (
    <div
      className={`rounded-xl border px-3 py-2 text-center ${
        strong ? "border-accent-ink font-semibold text-accent-ink md:flex-1" : "border-line"
      }`}
    >
      {children}
    </div>
  );
}

function Arrow() {
  return (
    <span className="self-center text-muted">
      <span className="md:hidden">↓</span>
      <span className="hidden md:inline">→</span>
    </span>
  );
}
