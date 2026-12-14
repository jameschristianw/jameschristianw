/** Placeholder for a screenshot that isn't ready yet. Swap for next/image when it is. */
export function ImageSlot({ label }: { label: string }) {
  return (
    <figure className="my-8 grid aspect-video place-items-center rounded-[var(--radius-card)] border-2 border-dashed border-line bg-card p-6 text-center">
      <figcaption className="font-mono text-sm text-muted">{label}</figcaption>
    </figure>
  );
}
