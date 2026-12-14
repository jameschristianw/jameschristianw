import type { AnchorHTMLAttributes } from "react";

const styles = {
  primary: "bg-accent text-on-accent hover:bg-accent/90",
  secondary: "border border-ink/25 text-ink hover:border-ink hover:bg-card",
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: keyof typeof styles }) {
  return (
    <a
      {...props}
      className={`inline-flex h-12 items-center gap-2 rounded-full px-6 font-medium transition-colors duration-150 ${styles[variant]} ${className}`}
    />
  );
}
