export function Chip({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  const colors =
    tone === "dark" ? "border-inverse-line text-inverse-ink" : "border-line text-ink";
  return (
    <li className={`rounded-full border px-3 py-1 font-mono text-[0.8125rem] ${colors}`}>{children}</li>
  );
}
