export function Monogram({ text, size = "sm" }: { text: string; size?: "sm" | "lg" }) {
  if (size === "lg") {
    return (
      <span className="font-display text-7xl font-bold tracking-tight text-on-accent md:text-8xl">
        {text}
      </span>
    );
  }
  return (
    <span className="grid size-11 place-items-center rounded-full bg-ink font-display text-base font-bold text-bg">
      {text}
    </span>
  );
}
